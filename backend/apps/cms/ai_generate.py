"""
AI content generation — routes to whichever provider is configured in SiteSettings.
Supports: Claude (Anthropic), OpenAI (ChatGPT), Google Gemini.
Uses plain `requests` — no extra SDK dependencies required.
"""
import requests
import json


def _get_setting(key, default=''):
    from .models import SiteSettings
    obj = SiteSettings.objects.filter(key=key).first()
    return obj.value if obj else default


SYSTEM_PROMPTS = {
    'blog_post': (
        "You are a professional content writer for Mosaique Private Limited, "
        "a Japan job placement and Japanese language training company based in Malleshwaram, Bengaluru, India. "
        "Write clear, engaging, SEO-friendly content. Use simple English suitable for Indian readers "
        "interested in Japan opportunities. Keep the tone professional yet approachable."
    ),
    'job_description': (
        "You are an experienced HR professional writing job descriptions for Mosaique Private Limited. "
        "Write clear, structured job descriptions with Responsibilities, Requirements, and Benefits sections. "
        "Focus on Japan-related roles and Japanese language positions. Be concise and professional."
    ),
    'article': (
        "You are a content writer for Mosaique Private Limited, specialising in articles about "
        "Japan, Japanese culture, JLPT preparation, SSW visa, and career opportunities in Japan for Indians. "
        "Write informative, well-structured articles with clear headings."
    ),
    'excerpt': (
        "You are a copywriter. Write a concise, compelling excerpt (max 160 characters) "
        "for the given content. No quotes, no ellipsis at the end."
    ),
    'general': (
        "You are a helpful writing assistant for Mosaique Private Limited, "
        "a Japan job placement and Japanese language training company."
    ),
}


def _call_claude(api_key, model, system_prompt, user_prompt, max_tokens, temperature):
    model = model or 'claude-sonnet-4-6'
    resp = requests.post(
        'https://api.anthropic.com/v1/messages',
        headers={
            'x-api-key': api_key,
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
        },
        json={
            'model': model,
            'max_tokens': int(max_tokens),
            'system': system_prompt,
            'messages': [{'role': 'user', 'content': user_prompt}],
        },
        timeout=30,
    )
    if resp.status_code != 200:
        raise ValueError(f'Claude API error {resp.status_code}: {resp.text[:300]}')
    data = resp.json()
    return data['content'][0]['text']


def _call_openai(api_key, model, system_prompt, user_prompt, max_tokens, temperature):
    model = model or 'gpt-4o'
    resp = requests.post(
        'https://api.openai.com/v1/chat/completions',
        headers={
            'Authorization': f'Bearer {api_key}',
            'Content-Type': 'application/json',
        },
        json={
            'model': model,
            'max_tokens': int(max_tokens),
            'temperature': float(temperature),
            'messages': [
                {'role': 'system', 'content': system_prompt},
                {'role': 'user',   'content': user_prompt},
            ],
        },
        timeout=30,
    )
    if resp.status_code != 200:
        raise ValueError(f'OpenAI API error {resp.status_code}: {resp.text[:300]}')
    return resp.json()['choices'][0]['message']['content']


def _call_gemini(api_key, model, system_prompt, user_prompt, max_tokens, temperature):
    model = model or 'gemini-1.5-flash'
    url = f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}'
    resp = requests.post(
        url,
        headers={'Content-Type': 'application/json'},
        json={
            'contents': [{
                'parts': [{'text': f'{system_prompt}\n\n{user_prompt}'}],
            }],
            'generationConfig': {
                'maxOutputTokens': int(max_tokens),
                'temperature': float(temperature),
            },
        },
        timeout=30,
    )
    if resp.status_code != 200:
        raise ValueError(f'Gemini API error {resp.status_code}: {resp.text[:300]}')
    return resp.json()['candidates'][0]['content']['parts'][0]['text']


def generate_content(prompt, context_type='general'):
    """
    Main entry point. Reads provider config from SiteSettings and calls the right API.
    Returns generated text string.
    Raises ValueError on misconfiguration or API error.
    """
    provider    = _get_setting('ai_provider', 'claude').lower()
    api_key     = _get_setting('ai_api_key')
    model       = _get_setting('ai_model')
    max_tokens  = _get_setting('ai_max_tokens', '1500')
    temperature = _get_setting('ai_temperature', '0.7')
    enabled     = _get_setting('ai_enabled', 'false').lower() == 'true'

    if not enabled:
        raise ValueError('AI Assistant is disabled. Enable it in Settings → AI Assistant.')
    if not api_key:
        raise ValueError('AI API key not configured. Go to Settings → AI Assistant.')

    system_prompt = SYSTEM_PROMPTS.get(context_type, SYSTEM_PROMPTS['general'])

    if provider == 'claude':
        return _call_claude(api_key, model, system_prompt, prompt, max_tokens, temperature)
    elif provider == 'openai':
        return _call_openai(api_key, model, system_prompt, prompt, max_tokens, temperature)
    elif provider == 'gemini':
        return _call_gemini(api_key, model, system_prompt, prompt, max_tokens, temperature)
    else:
        raise ValueError(f'Unknown AI provider: {provider}. Choose claude, openai, or gemini.')


def verify_ai_connection(provider, api_key, model):
    """Quick test — sends a minimal prompt to confirm the key works."""
    try:
        if provider == 'claude':
            result = _call_claude(api_key, model or 'claude-haiku-4-5-20251001',
                                  'You are a test assistant.', 'Say OK', 10, 0.0)
        elif provider == 'openai':
            result = _call_openai(api_key, model or 'gpt-4o-mini',
                                  'You are a test assistant.', 'Say OK', 10, 0.0)
        elif provider == 'gemini':
            result = _call_gemini(api_key, model or 'gemini-1.5-flash',
                                  'You are a test assistant.', 'Say OK', 10, 0.0)
        else:
            return False, f'Unknown provider: {provider}'
        return True, f'Connected! Response: {result.strip()[:50]}'
    except Exception as exc:
        return False, str(exc)
