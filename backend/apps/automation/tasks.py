import logging
from celery import shared_task
from .models import WebhookLog
from .triggers import fire_n8n_webhook

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=3, default_retry_delay=60)
def trigger_n8n_webhook(self, event_type: str, payload: dict):
    """
    Celery task: fire n8n webhook and log result.
    Retries up to 3 times on failure with 60s delay.
    """
    log = WebhookLog.objects.create(
        event_type=event_type,
        payload=payload,
        status=WebhookLog.Status.PENDING,
    )

    result = fire_n8n_webhook(event_type, payload)

    if result['success']:
        log.status = WebhookLog.Status.SUCCESS
        log.n8n_response = result.get('data', {})
        log.save()
        logger.info(f'n8n webhook success: {event_type} (log_id={log.id})')
    else:
        log.retry_count += 1
        log.error_message = result.get('error', '')

        try:
            log.status = WebhookLog.Status.RETRYING
            log.save()
            raise self.retry(exc=Exception(result['error']))
        except self.MaxRetriesExceededError:
            log.status = WebhookLog.Status.FAILED
            log.save()
            logger.error(f'n8n webhook failed after retries: {event_type} (log_id={log.id})')
