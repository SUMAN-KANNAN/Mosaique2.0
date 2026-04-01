from django.contrib import admin
from .models import Enquiry, Enrollment, JobApplication, PartnerSubmission


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'phone', 'subject', 'status', 'created_at']
    list_filter = ['subject', 'status']
    search_fields = ['name', 'email', 'phone']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'utm_source', 'utm_medium', 'utm_campaign', 'referrer']


@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['full_name', 'email', 'phone', 'course', 'status', 'created_at']
    list_filter = ['status', 'course']
    search_fields = ['full_name', 'email', 'phone']
    ordering = ['-created_at']
    readonly_fields = ['created_at']


@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'phone', 'job', 'status', 'created_at']
    list_filter = ['status', 'job']
    search_fields = ['name', 'email', 'phone']
    ordering = ['-created_at']
    readonly_fields = ['resume_key', 'created_at']


@admin.register(PartnerSubmission)
class PartnerSubmissionAdmin(admin.ModelAdmin):
    list_display = ['name', 'organisation', 'country', 'partner_type', 'status', 'created_at']
    list_filter = ['partner_type', 'status', 'country']
    search_fields = ['name', 'organisation', 'email']
    ordering = ['-created_at']
