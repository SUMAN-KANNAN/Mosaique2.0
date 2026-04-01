from rest_framework import serializers
from .models import (
    BlogPost, JobListing, Course, GalleryAlbum, GalleryImage,
    Project, Collaborator, TrustStat, Achievement, Testimonial, TeamMember
)
from utils.s3 import generate_presigned_url


class BlogPostSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()
    og_image_url = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'excerpt', 'content',
            'seo_title', 'meta_description', 'og_image_url',
            'author', 'author_name', 'category', 'tags',
            'is_published', 'published_at', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_author_name(self, obj):
        if obj.author:
            return f'{obj.author.first_name} {obj.author.last_name}'.strip() or obj.author.username
        return None

    def get_og_image_url(self, obj):
        return generate_presigned_url(obj.og_image_key) if obj.og_image_key else None


class BlogPostListSerializer(serializers.ModelSerializer):
    """Lightweight serializer for list views — no full content."""
    author_name = serializers.SerializerMethodField()
    og_image_url = serializers.SerializerMethodField()

    class Meta:
        model = BlogPost
        fields = [
            'id', 'title', 'slug', 'excerpt', 'og_image_url',
            'author_name', 'category', 'tags', 'published_at',
        ]

    def get_author_name(self, obj):
        if obj.author:
            return f'{obj.author.first_name} {obj.author.last_name}'.strip() or obj.author.username
        return None

    def get_og_image_url(self, obj):
        return generate_presigned_url(obj.og_image_key) if obj.og_image_key else None


class JobListingSerializer(serializers.ModelSerializer):
    class Meta:
        model = JobListing
        fields = [
            'id', 'title', 'slug', 'description', 'requirements',
            'location', 'job_type', 'is_active', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class CourseSerializer(serializers.ModelSerializer):
    thumbnail_url = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            'id', 'title', 'slug', 'description', 'duration',
            'level', 'price', 'thumbnail_url', 'features',
            'is_active', 'order', 'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_thumbnail_url(self, obj):
        return generate_presigned_url(obj.thumbnail_key) if obj.thumbnail_key else None


class GalleryImageSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model  = GalleryImage
        fields = ['id', 'album', 'image_url', 'image_key', 'caption', 'order', 'created_at']
        read_only_fields = ['id', 'created_at', 'image_url']

    def get_image_url(self, obj):
        return generate_presigned_url(obj.image_key) if obj.image_key else None


class GalleryAlbumSerializer(serializers.ModelSerializer):
    cover_url   = serializers.SerializerMethodField()
    photo_count = serializers.IntegerField(read_only=True, default=0)

    class Meta:
        model  = GalleryAlbum
        fields = [
            'id', 'title', 'description', 'cover_url', 'cover_key',
            'category', 'is_published', 'order', 'photo_count',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'cover_url', 'photo_count']

    def get_cover_url(self, obj):
        return generate_presigned_url(obj.cover_key) if obj.cover_key else None


class GalleryAlbumDetailSerializer(GalleryAlbumSerializer):
    """Same as album serializer but embeds images."""
    images = GalleryImageSerializer(many=True, read_only=True)

    class Meta(GalleryAlbumSerializer.Meta):
        fields = GalleryAlbumSerializer.Meta.fields + ['images']


class ProjectSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = [
            'id', 'title', 'slug', 'description', 'image_url',
            'tech_stack', 'features', 'link', 'is_featured', 'order',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_image_url(self, obj):
        return generate_presigned_url(obj.image_key) if obj.image_key else None


class CollaboratorSerializer(serializers.ModelSerializer):
    logo_url = serializers.SerializerMethodField()

    class Meta:
        model = Collaborator
        fields = [
            'id', 'name', 'logo_url', 'website', 'category',
            'description', 'is_active', 'order',
        ]

    def get_logo_url(self, obj):
        return generate_presigned_url(obj.logo_key) if obj.logo_key else None


class TrustStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = TrustStat
        fields = ['id', 'label', 'value', 'sub_label', 'order', 'updated_at']


class AchievementSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Achievement
        fields = [
            'id', 'title', 'description', 'date', 'image_url',
            'is_featured', 'order', 'created_at',
        ]

    def get_image_url(self, obj):
        return generate_presigned_url(obj.image_key) if obj.image_key else None


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = [
            'id', 'name', 'initials', 'quote', 'role',
            'location', 'rating', 'order',
        ]


class TeamMemberSerializer(serializers.ModelSerializer):
    photo_url = serializers.SerializerMethodField()

    class Meta:
        model = TeamMember
        fields = [
            'id', 'name', 'initials', 'role_title', 'designation',
            'department', 'bio', 'photo_url', 'linkedin', 'color', 'order',
            'created_at', 'updated_at',
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_photo_url(self, obj):
        return generate_presigned_url(obj.photo_key) if obj.photo_key else None
