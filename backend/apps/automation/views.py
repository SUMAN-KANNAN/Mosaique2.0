from rest_framework import generics
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

from .models import WebhookLog
from apps.accounts.permissions import IsAdmin


class WebhookLogListView(generics.ListAPIView):
    permission_classes = [IsAdmin]

    def get_queryset(self):
        return WebhookLog.objects.all().order_by('-created_at')[:100]

    def list(self, request, *args, **kwargs):
        qs = self.get_queryset()
        data = [
            {
                'id': log.id,
                'event_type': log.event_type,
                'status': log.status,
                'retry_count': log.retry_count,
                'error_message': log.error_message,
                'created_at': log.created_at,
            }
            for log in qs
        ]
        return Response(data)
