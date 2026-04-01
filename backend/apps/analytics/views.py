from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.db.models import Count
from django.utils import timezone
from datetime import timedelta

from .models import AnalyticsEvent, ActivityLog
from .serializers import AnalyticsEventSerializer, ActivityLogSerializer
from apps.accounts.permissions import IsAdmin, IsViewer


class TrackEventView(generics.CreateAPIView):
    serializer_class = AnalyticsEventSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        serializer.save(
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')[:500],
        )


class TrafficSummaryView(APIView):
    permission_classes = [IsAdmin]

    def get(self, request):
        days = int(request.query_params.get('days', 30))
        since = timezone.now() - timedelta(days=days)

        by_source = (
            AnalyticsEvent.objects
            .filter(created_at__gte=since, event_type=AnalyticsEvent.EventType.PAGE_VIEW)
            .values('utm_source')
            .annotate(count=Count('id'))
            .order_by('-count')
        )

        by_day = (
            AnalyticsEvent.objects
            .filter(created_at__gte=since, event_type=AnalyticsEvent.EventType.PAGE_VIEW)
            .extra(select={'day': "DATE(created_at)"})
            .values('day')
            .annotate(count=Count('id'))
            .order_by('day')
        )

        return Response({
            'by_source': list(by_source),
            'by_day': list(by_day),
            'total_events': AnalyticsEvent.objects.filter(created_at__gte=since).count(),
        })


class ActivityLogListView(generics.ListAPIView):
    serializer_class = ActivityLogSerializer
    permission_classes = [IsViewer]

    def get_queryset(self):
        qs = ActivityLog.objects.select_related('user').order_by('-created_at')
        params = self.request.query_params

        action = params.get('action')
        model_name = params.get('model')
        user_id = params.get('user')
        date_from = params.get('date_from')
        date_to = params.get('date_to')

        if action:
            qs = qs.filter(action=action.upper())
        if model_name:
            qs = qs.filter(model_name__icontains=model_name)
        if user_id:
            qs = qs.filter(user_id=user_id)
        if date_from:
            qs = qs.filter(created_at__date__gte=date_from)
        if date_to:
            qs = qs.filter(created_at__date__lte=date_to)

        return qs
