from rest_framework import serializers
from .models import AnalyticsEvent, ActivityLog


class AnalyticsEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnalyticsEvent
        fields = [
            'event_type', 'page_url', 'referrer',
            'utm_source', 'utm_medium', 'utm_campaign', 'utm_content',
            'session_id',
        ]


class TrafficSummarySerializer(serializers.Serializer):
    source = serializers.CharField()
    count = serializers.IntegerField()


class ActivityLogSerializer(serializers.ModelSerializer):
    user_email    = serializers.SerializerMethodField()
    user_name     = serializers.SerializerMethodField()
    user_initials = serializers.SerializerMethodField()
    user_role     = serializers.SerializerMethodField()

    class Meta:
        model  = ActivityLog
        fields = [
            'id', 'action', 'model_name', 'object_id', 'object_repr',
            'ip_address', 'created_at',
            'user_email', 'user_name', 'user_initials', 'user_role',
        ]

    def get_user_email(self, obj):
        return obj.user.email if obj.user else None

    def get_user_name(self, obj):
        if not obj.user:
            return 'System'
        return obj.user.get_full_name() or obj.user.email

    def get_user_initials(self, obj):
        if not obj.user:
            return 'SY'
        name = obj.user.get_full_name()
        if name:
            parts = name.split()
            return (parts[0][0] + (parts[-1][0] if len(parts) > 1 else parts[0][-1])).upper()
        return obj.user.email[:2].upper()

    def get_user_role(self, obj):
        return obj.user.role if obj.user else None
