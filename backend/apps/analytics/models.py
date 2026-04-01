from django.db import models
from django.conf import settings


class AnalyticsEvent(models.Model):
    class EventType(models.TextChoices):
        PAGE_VIEW = 'PAGE_VIEW', 'Page View'
        FORM_SUBMIT = 'FORM_SUBMIT', 'Form Submit'
        CTA_CLICK = 'CTA_CLICK', 'CTA Click'
        CHATBOT_OPEN = 'CHATBOT_OPEN', 'Chatbot Open'

    event_type = models.CharField(max_length=20, choices=EventType.choices)
    page_url = models.CharField(max_length=500)
    referrer = models.CharField(max_length=500, blank=True)
    utm_source = models.CharField(max_length=100, blank=True)
    utm_medium = models.CharField(max_length=100, blank=True)
    utm_campaign = models.CharField(max_length=100, blank=True)
    utm_content = models.CharField(max_length=100, blank=True)
    session_id = models.CharField(max_length=100, blank=True)
    user_agent = models.CharField(max_length=500, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        indexes = [
            models.Index(fields=['utm_source', 'created_at']),
            models.Index(fields=['event_type', 'created_at']),
        ]

    def __str__(self):
        return f'{self.event_type} — {self.page_url} ({self.created_at.date()})'


class ActivityLog(models.Model):
    class Action(models.TextChoices):
        CREATE = 'CREATE', 'Created'
        UPDATE = 'UPDATE', 'Updated'
        DELETE = 'DELETE', 'Deleted'

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True, blank=True,
        related_name='activity_logs',
    )
    action      = models.CharField(max_length=10, choices=Action.choices)
    model_name  = models.CharField(max_length=100)   # e.g. "BlogPost"
    object_id   = models.CharField(max_length=100, blank=True)
    object_repr = models.CharField(max_length=500, blank=True)  # str(instance)
    ip_address  = models.GenericIPAddressField(null=True, blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        indexes  = [
            models.Index(fields=['-created_at']),
            models.Index(fields=['user', '-created_at']),
            models.Index(fields=['model_name', '-created_at']),
            models.Index(fields=['action', '-created_at']),
        ]

    def __str__(self):
        user = self.user.email if self.user else 'system'
        return f'{self.action} {self.model_name} #{self.object_id} by {user}'
