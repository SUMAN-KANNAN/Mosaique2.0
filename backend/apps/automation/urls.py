from django.urls import path
from .views import WebhookLogListView

urlpatterns = [
    path('webhook-logs/', WebhookLogListView.as_view(), name='webhook_log_list'),
]
