from rest_framework import serializers
from .models import Trainer, Alumni
from utils.s3 import generate_presigned_url


class TrainerSerializer(serializers.ModelSerializer):
    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = Trainer
        fields = [
            'id', 'name', 'photo_url', 'bio', 'specialization',
            'experience_years', 'jlpt_level', 'linkedin', 'is_active', 'order',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at', 'photo_url']

    def get_photo_url(self, obj):
        return generate_presigned_url(obj.photo_key) if obj.photo_key else None


class AlumniSerializer(serializers.ModelSerializer):
    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = Alumni
        fields = [
            'id', 'name', 'photo_url', 'batch_year', 'current_company',
            'current_city', 'testimonial', 'dispatch_year', 'jlpt_level',
            'industry', 'is_featured', 'order', 'created_at',
        ]
        read_only_fields = ['id', 'created_at', 'photo_url']

    def get_photo_url(self, obj):
        return generate_presigned_url(obj.photo_key) if obj.photo_key else None
