from rest_framework import serializers
from .models import Enquiry, Enrollment, JobApplication, PartnerSubmission
from utils.s3 import generate_presigned_url


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = [
            'id', 'name', 'email', 'phone', 'subject', 'message',
            'utm_source', 'utm_medium', 'utm_campaign', 'referrer',
            'status', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'created_at']


class EnrollmentSerializer(serializers.ModelSerializer):
    course_title = serializers.SerializerMethodField()

    class Meta:
        model = Enrollment
        fields = [
            'id', 'full_name', 'email', 'phone', 'date_of_birth',
            'course', 'course_title', 'preferred_batch', 'qualification',
            'message', 'utm_source', 'utm_medium', 'status', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'created_at']

    def get_course_title(self, obj):
        return obj.course.title if obj.course else None


class JobApplicationSerializer(serializers.ModelSerializer):
    job_title = serializers.SerializerMethodField()
    resume_url = serializers.SerializerMethodField()

    class Meta:
        model = JobApplication
        fields = [
            'id', 'name', 'email', 'phone',
            'job', 'job_title', 'resume_key', 'resume_url',
            'cover_letter', 'status', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'created_at', 'resume_url']
        extra_kwargs = {'resume_key': {'write_only': True}}

    def get_job_title(self, obj):
        return obj.job.title if obj.job else None

    def get_resume_url(self, obj):
        return generate_presigned_url(obj.resume_key) if obj.resume_key else None


class PartnerSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = PartnerSubmission
        fields = [
            'id', 'name', 'organisation', 'country', 'email',
            'partner_type', 'message', 'status', 'created_at',
        ]
        read_only_fields = ['id', 'status', 'created_at']
