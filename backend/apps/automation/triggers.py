"""
n8n webhook trigger functions.
Each function maps an event type to a specific n8n workflow webhook URL.
"""
import requests
import logging
from django.conf import settings

logger = logging.getLogger(__name__)

WORKFLOW_MAP = {
    'enquiry': 'enquiry-received',
    'enrollment': 'enrollment-received',
    'job_application': 'job-application-received',
    'partner_submission': 'partner-submission-received',
}


def fire_n8n_webhook(event_type: str, payload: dict) -> dict:
    """
    POST payload to the corresponding n8n webhook.
    Returns response dict with status and data.
    """
    workflow_id = WORKFLOW_MAP.get(event_type)
    if not workflow_id:
        logger.warning(f'No n8n workflow mapped for event: {event_type}')
        return {'success': False, 'error': 'No workflow mapped'}

    url = f'{settings.N8N_WEBHOOK_BASE_URL}/{workflow_id}'
    headers = {'Content-Type': 'application/json'}

    if settings.N8N_AUTH_TOKEN:
        headers['Authorization'] = f'Bearer {settings.N8N_AUTH_TOKEN}'

    try:
        response = requests.post(url, json=payload, headers=headers, timeout=10)
        response.raise_for_status()
        return {'success': True, 'data': response.json() if response.content else {}}
    except requests.exceptions.Timeout:
        logger.error(f'n8n webhook timeout for {event_type}')
        return {'success': False, 'error': 'Timeout'}
    except requests.exceptions.RequestException as e:
        logger.error(f'n8n webhook error for {event_type}: {e}')
        return {'success': False, 'error': str(e)}
