"""
ActivityLogMixin — drop into any DRF generics view to auto-record
CREATE / UPDATE / DELETE actions to the ActivityLog model.
"""


def get_client_ip(request) -> str:
    xff = request.META.get('HTTP_X_FORWARDED_FOR')
    return xff.split(',')[0].strip() if xff else (request.META.get('REMOTE_ADDR') or '')


class ActivityLogMixin:
    """
    Mixin for DRF ListCreateAPIView / RetrieveUpdateDestroyAPIView.
    Infers the model name from the view's queryset.
    Swallow all exceptions so logging never breaks the primary operation.
    """

    def _get_model_label(self) -> str:
        qs = getattr(self, 'queryset', None)
        if qs is not None and hasattr(qs, 'model'):
            return qs.model.__name__
        return type(self).__name__

    def _log(self, action: str, obj) -> None:
        from apps.analytics.models import ActivityLog
        req = getattr(self, 'request', None)
        if req is None:
            return
        try:
            ActivityLog.objects.create(
                user=req.user if req.user.is_authenticated else None,
                action=action,
                model_name=self._get_model_label(),
                object_id=str(obj.pk) if obj is not None and hasattr(obj, 'pk') else '',
                object_repr=str(obj)[:500] if obj is not None else '',
                ip_address=get_client_ip(req),
            )
        except Exception:
            pass

    def perform_create(self, serializer):
        super().perform_create(serializer)
        self._log('CREATE', serializer.instance)

    def perform_update(self, serializer):
        super().perform_update(serializer)
        self._log('UPDATE', serializer.instance)

    def perform_destroy(self, instance):
        self._log('DELETE', instance)
        super().perform_destroy(instance)
