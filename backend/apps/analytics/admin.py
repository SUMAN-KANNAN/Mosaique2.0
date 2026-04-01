from django.contrib import admin
from .models import AnalyticsEvent


@admin.register(AnalyticsEvent)
class AnalyticsEventAdmin(admin.ModelAdmin):
    list_display = ['event_type', 'page_url', 'utm_source', 'utm_medium', 'created_at']
    list_filter = ['event_type', 'utm_source']
    search_fields = ['page_url', 'utm_campaign']
    ordering = ['-created_at']
    readonly_fields = [f.name for f in AnalyticsEvent._meta.fields]

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False
