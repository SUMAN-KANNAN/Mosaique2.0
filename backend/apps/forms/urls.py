from django.urls import path
from .views import (
    EnquiryCreateView, EnquiryAdminListView, EnquiryAdminDetailView,
    EnrollmentCreateView, EnrollmentAdminListView, EnrollmentAdminDetailView,
    JobApplicationCreateView, JobApplicationAdminListView, JobApplicationAdminDetailView,
    PartnerSubmissionCreateView, PartnerSubmissionAdminListView, PartnerSubmissionAdminDetailView,
    OverviewStatsView,
)

urlpatterns = [
    # Public submission endpoints
    path('enquiry/', EnquiryCreateView.as_view(), name='enquiry_create'),
    path('enrollment/', EnrollmentCreateView.as_view(), name='enrollment_create'),
    path('job-application/', JobApplicationCreateView.as_view(), name='job_application_create'),
    path('partner/', PartnerSubmissionCreateView.as_view(), name='partner_create'),

    # Admin (HR-protected)
    path('admin/enquiries/', EnquiryAdminListView.as_view(), name='enquiry_admin_list'),
    path('admin/enquiries/<int:pk>/', EnquiryAdminDetailView.as_view(), name='enquiry_admin_detail'),
    path('admin/enrollments/', EnrollmentAdminListView.as_view(), name='enrollment_admin_list'),
    path('admin/enrollments/<int:pk>/', EnrollmentAdminDetailView.as_view(), name='enrollment_admin_detail'),
    path('admin/applications/', JobApplicationAdminListView.as_view(), name='application_admin_list'),
    path('admin/applications/<int:pk>/', JobApplicationAdminDetailView.as_view(), name='application_admin_detail'),
    path('admin/partners/', PartnerSubmissionAdminListView.as_view(), name='partner_admin_list'),
    path('admin/partners/<int:pk>/', PartnerSubmissionAdminDetailView.as_view(), name='partner_admin_detail'),
    path('admin/overview/',          OverviewStatsView.as_view(),               name='overview_stats'),
]
