from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django.db.models import Count
from django.db.models.functions import TruncDate
from django.utils import timezone
from datetime import timedelta

from .models import Enquiry, Enrollment, JobApplication, PartnerSubmission
from .serializers import (
    EnquirySerializer, EnrollmentSerializer,
    JobApplicationSerializer, PartnerSubmissionSerializer,
)
from apps.accounts.permissions import IsHR, IsViewer
from apps.automation.tasks import trigger_n8n_webhook
from utils.activity import ActivityLogMixin


class EnquiryCreateView(generics.CreateAPIView):
    serializer_class = EnquirySerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        instance = serializer.save()
        trigger_n8n_webhook.delay('enquiry', {
            'id': instance.id,
            'name': instance.name,
            'email': instance.email,
            'phone': instance.phone,
            'subject': instance.subject,
            'message': instance.message,
        })


class EnquiryAdminListView(generics.ListAPIView):
    serializer_class = EnquirySerializer
    permission_classes = [IsHR]

    def get_queryset(self):
        return Enquiry.objects.all().order_by('-created_at')


class EnquiryAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateAPIView):
    serializer_class = EnquirySerializer
    permission_classes = [IsHR]
    queryset = Enquiry.objects.all()


class EnrollmentCreateView(generics.CreateAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        instance = serializer.save()
        trigger_n8n_webhook.delay('enrollment', {
            'id': instance.id,
            'full_name': instance.full_name,
            'email': instance.email,
            'phone': instance.phone,
            'course': instance.course.title if instance.course else '',
        })


class EnrollmentAdminListView(generics.ListAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [IsHR]

    def get_queryset(self):
        return Enrollment.objects.select_related('course').order_by('-created_at')


class EnrollmentAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateAPIView):
    serializer_class = EnrollmentSerializer
    permission_classes = [IsHR]
    queryset = Enrollment.objects.select_related('course')


class JobApplicationCreateView(generics.CreateAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        instance = serializer.save()
        trigger_n8n_webhook.delay('job_application', {
            'id': instance.id,
            'name': instance.name,
            'email': instance.email,
            'phone': instance.phone,
            'job': instance.job.title if instance.job else '',
        })


class JobApplicationAdminListView(generics.ListAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [IsHR]

    def get_queryset(self):
        return JobApplication.objects.select_related('job').order_by('-created_at')


class JobApplicationAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateAPIView):
    serializer_class = JobApplicationSerializer
    permission_classes = [IsHR]
    queryset = JobApplication.objects.select_related('job')


class PartnerSubmissionCreateView(generics.CreateAPIView):
    serializer_class = PartnerSubmissionSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        instance = serializer.save()
        trigger_n8n_webhook.delay('partner_submission', {
            'id': instance.id,
            'name': instance.name,
            'organisation': instance.organisation,
            'email': instance.email,
            'partner_type': instance.partner_type,
        })


class PartnerSubmissionAdminListView(generics.ListAPIView):
    serializer_class = PartnerSubmissionSerializer
    permission_classes = [IsHR]
    queryset = PartnerSubmission.objects.all().order_by('-created_at')


class PartnerSubmissionAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateAPIView):
    serializer_class = PartnerSubmissionSerializer
    permission_classes = [IsHR]
    queryset = PartnerSubmission.objects.all()


class OverviewStatsView(APIView):
    """
    GET /api/v1/forms/admin/overview/
    Returns combined website + form submission stats for the dashboard and analytics pages.
    Accessible by VIEWER and above.
    """
    permission_classes = [IsViewer]

    def get(self, request):
        from apps.analytics.models import AnalyticsEvent

        now              = timezone.now()
        today            = now.date()
        this_month_start = today.replace(day=1)
        last_month_end   = this_month_start
        last_month_start = (this_month_start - timedelta(days=1)).replace(day=1)
        thirty_days_ago  = today - timedelta(days=30)

        # ── Website analytics ────────────────────────────
        ev = AnalyticsEvent.objects
        page_views_total   = ev.filter(event_type='PAGE_VIEW').count()
        page_views_today   = ev.filter(event_type='PAGE_VIEW', created_at__date=today).count()
        page_views_week    = ev.filter(event_type='PAGE_VIEW', created_at__date__gte=today - timedelta(days=7)).count()
        page_views_month   = ev.filter(event_type='PAGE_VIEW', created_at__date__gte=this_month_start).count()
        page_views_lmonth  = ev.filter(event_type='PAGE_VIEW',
                                        created_at__date__gte=last_month_start,
                                        created_at__date__lt=last_month_end).count()
        unique_sessions    = ev.filter(event_type='PAGE_VIEW').values('session_id').distinct().count()
        total_events       = ev.count()

        # ── Enrollments ──────────────────────────────────
        enroll_total      = Enrollment.objects.count()
        enroll_pending    = Enrollment.objects.filter(status='PENDING').count()
        enroll_confirmed  = Enrollment.objects.filter(status='CONFIRMED').count()
        enroll_rejected   = Enrollment.objects.filter(status='REJECTED').count()
        enroll_waitlisted = Enrollment.objects.filter(status='WAITLISTED').count()
        enroll_month      = Enrollment.objects.filter(created_at__date__gte=this_month_start).count()
        enroll_lmonth     = Enrollment.objects.filter(created_at__date__gte=last_month_start,
                                                       created_at__date__lt=last_month_end).count()

        # ── Enquiries ────────────────────────────────────
        enq_total   = Enquiry.objects.count()
        enq_new     = Enquiry.objects.filter(status='NEW').count()
        enq_read    = Enquiry.objects.filter(status='READ').count()
        enq_replied = Enquiry.objects.filter(status='REPLIED').count()
        enq_month   = Enquiry.objects.filter(created_at__date__gte=this_month_start).count()
        enq_lmonth  = Enquiry.objects.filter(created_at__date__gte=last_month_start,
                                               created_at__date__lt=last_month_end).count()

        # ── Job applications ─────────────────────────────
        app_total       = JobApplication.objects.count()
        app_new         = JobApplication.objects.filter(status='NEW').count()
        app_reviewing   = JobApplication.objects.filter(status='REVIEWING').count()
        app_shortlisted = JobApplication.objects.filter(status='SHORTLISTED').count()
        app_hired       = JobApplication.objects.filter(status='HIRED').count()
        app_month       = JobApplication.objects.filter(created_at__date__gte=this_month_start).count()
        app_lmonth      = JobApplication.objects.filter(created_at__date__gte=last_month_start,
                                                         created_at__date__lt=last_month_end).count()

        # ── Partner submissions ──────────────────────────
        partner_total    = PartnerSubmission.objects.count()
        partner_new      = PartnerSubmission.objects.filter(status='NEW').count()
        partner_review   = PartnerSubmission.objects.filter(status='IN_REVIEW').count()
        partner_month    = PartnerSubmission.objects.filter(created_at__date__gte=this_month_start).count()
        partner_lmonth   = PartnerSubmission.objects.filter(created_at__date__gte=last_month_start,
                                                             created_at__date__lt=last_month_end).count()

        # ── 30-day daily trend ───────────────────────────
        def daily_counts(qs):
            return dict(
                qs.filter(created_at__date__gte=thirty_days_ago)
                  .annotate(d=TruncDate('created_at'))
                  .values('d')
                  .annotate(n=Count('id'))
                  .values_list('d', 'n')
            )

        dv = daily_counts(ev.filter(event_type='PAGE_VIEW'))
        de = daily_counts(Enrollment.objects)
        dq = daily_counts(Enquiry.objects)
        da = daily_counts(JobApplication.objects)

        trend = []
        for i in range(30):
            d = thirty_days_ago + timedelta(days=i + 1)
            trend.append({
                'date':         d.strftime('%b %d'),
                'page_views':   dv.get(d, 0),
                'enrollments':  de.get(d, 0),
                'enquiries':    dq.get(d, 0),
                'applications': da.get(d, 0),
            })

        # ── Recent activity ──────────────────────────────
        recent_enrollments = EnrollmentSerializer(
            Enrollment.objects.select_related('course').order_by('-created_at')[:6], many=True
        ).data
        recent_enquiries = EnquirySerializer(
            Enquiry.objects.order_by('-created_at')[:6], many=True
        ).data

        return Response({
            'website': {
                'page_views_total':  page_views_total,
                'page_views_today':  page_views_today,
                'page_views_week':   page_views_week,
                'page_views_month':  page_views_month,
                'page_views_lmonth': page_views_lmonth,
                'unique_sessions':   unique_sessions,
                'total_events':      total_events,
            },
            'enrollments': {
                'total':      enroll_total,
                'pending':    enroll_pending,
                'confirmed':  enroll_confirmed,
                'rejected':   enroll_rejected,
                'waitlisted': enroll_waitlisted,
                'this_month': enroll_month,
                'last_month': enroll_lmonth,
            },
            'enquiries': {
                'total':      enq_total,
                'new':        enq_new,
                'read':       enq_read,
                'replied':    enq_replied,
                'this_month': enq_month,
                'last_month': enq_lmonth,
            },
            'applications': {
                'total':       app_total,
                'new':         app_new,
                'reviewing':   app_reviewing,
                'shortlisted': app_shortlisted,
                'hired':       app_hired,
                'this_month':  app_month,
                'last_month':  app_lmonth,
            },
            'partners': {
                'total':      partner_total,
                'new':        partner_new,
                'in_review':  partner_review,
                'this_month': partner_month,
                'last_month': partner_lmonth,
            },
            'trend_30d':           trend,
            'recent_enrollments':  recent_enrollments,
            'recent_enquiries':    recent_enquiries,
        })
