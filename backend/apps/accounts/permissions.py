from rest_framework.permissions import BasePermission


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_admin


class IsEditor(BasePermission):
    """Admin or Editor can manage CMS content."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_editor


class IsHR(BasePermission):
    """Admin or HR can manage applications and enrollments."""
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.is_hr


class IsViewer(BasePermission):
    """Any authenticated user (ADMIN, EDITOR, HR, VIEWER) can read."""
    def has_permission(self, request, view):
        return request.user.is_authenticated


class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in ('GET', 'HEAD', 'OPTIONS'):
            return True
        return request.user.is_authenticated and request.user.is_admin
