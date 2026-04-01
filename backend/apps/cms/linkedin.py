"""
LinkedIn UGC Posts API helper.
Credentials (access token, person URN) are read from SiteSettings at call time.
"""
import requests


def _get_setting(key):
    from .models import SiteSettings
    obj = SiteSettings.objects.filter(key=key).first()
    return obj.value if obj else ''


def verify_linkedin_token(token):
    """
    Call /v2/me to check a token is valid.
    Returns (success: bool, person_id_or_error: str)
    """
    try:
        resp = requests.get(
            'https://api.linkedin.com/v2/me',
            headers={'Authorization': f'Bearer {token}'},
            timeout=10,
        )
        if resp.status_code == 200:
            return True, resp.json().get('id', '')
        return False, f'LinkedIn returned {resp.status_code}: {resp.text[:200]}'
    except Exception as exc:
        return False, str(exc)


def post_article_to_linkedin(post):
    """
    Share a published BlogPost as an article link on LinkedIn.
    Returns (success: bool, message: str)
    """
    token      = _get_setting('linkedin_access_token')
    person_urn = _get_setting('linkedin_person_urn')
    enabled    = _get_setting('linkedin_enabled').lower() == 'true'

    if not enabled:
        return False, 'LinkedIn posting is disabled in settings.'
    if not token or not person_urn:
        return False, 'LinkedIn credentials not configured in Settings → Social Media.'

    base_url = _get_setting('main_site_url') or 'https://mosaique.link'
    post_url = f'{base_url}/blog/{post.slug}'

    excerpt = (post.excerpt or '').strip()
    text = f'{post.title}\n\n{excerpt}\n\nRead more → {post_url}' if excerpt else f'{post.title}\n\nRead more → {post_url}'

    body = {
        'author': f'urn:li:person:{person_urn}',
        'lifecycleState': 'PUBLISHED',
        'specificContent': {
            'com.linkedin.ugc.ShareContent': {
                'shareCommentary': {'text': text},
                'shareMediaCategory': 'ARTICLE',
                'media': [{
                    'status': 'READY',
                    'description': {'text': excerpt or post.title},
                    'originalUrl': post_url,
                    'title': {'text': post.title},
                }],
            },
        },
        'visibility': {'com.linkedin.ugc.MemberNetworkVisibility': 'PUBLIC'},
    }

    try:
        resp = requests.post(
            'https://api.linkedin.com/v2/ugcPosts',
            json=body,
            headers={
                'Authorization': f'Bearer {token}',
                'Content-Type': 'application/json',
                'X-Restli-Protocol-Version': '2.0.0',
            },
            timeout=15,
        )
        if resp.status_code in (200, 201):
            return True, 'Posted to LinkedIn successfully.'
        return False, f'LinkedIn API error {resp.status_code}: {resp.text[:300]}'
    except Exception as exc:
        return False, f'Request failed: {exc}'
