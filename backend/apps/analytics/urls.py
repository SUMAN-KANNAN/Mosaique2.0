from django.urls import path
from .views import TrackEventView, TrafficSummaryView, ActivityLogListView

urlpatterns = [
    path('track/', TrackEventView.as_view(), name='track_event'),
    path('summary/', TrafficSummaryView.as_view(), name='traffic_summary'),
    path('admin/activity/', ActivityLogListView.as_view(), name='activity_log'),
]
