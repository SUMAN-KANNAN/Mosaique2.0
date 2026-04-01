from rest_framework import generics, filters, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from django_filters.rest_framework import DjangoFilterBackend

from .models import (
    BlogPost, JobListing, Course, GalleryAlbum, GalleryImage,
    Project, Collaborator, TrustStat, Achievement, Testimonial, TeamMember,
    SiteSettings,
)
from .serializers import (
    BlogPostSerializer, BlogPostListSerializer, JobListingSerializer,
    CourseSerializer, GalleryAlbumSerializer, GalleryAlbumDetailSerializer,
    GalleryImageSerializer, ProjectSerializer,
    CollaboratorSerializer, TrustStatSerializer, AchievementSerializer,
    TestimonialSerializer, TeamMemberSerializer,
)
from apps.accounts.permissions import IsEditor, IsAdmin
from utils.activity import ActivityLogMixin


# ─── Blog ──────────────────────────────────────────────────

class BlogPostListView(generics.ListAPIView):
    serializer_class = BlogPostListSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'is_published']
    search_fields = ['title', 'excerpt', 'tags']
    ordering_fields = ['published_at', 'created_at']

    def get_queryset(self):
        return BlogPost.objects.filter(is_published=True).select_related('author')


class BlogPostDetailView(generics.RetrieveAPIView):
    serializer_class = BlogPostSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'

    def get_queryset(self):
        return BlogPost.objects.filter(is_published=True).select_related('author')


class BlogPostAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    queryset = BlogPost.objects.all().select_related('author').order_by('-created_at')
    serializer_class = BlogPostSerializer
    permission_classes = [IsEditor]


class BlogPostAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer
    permission_classes = [IsEditor]
    lookup_field = 'slug'


# ─── Jobs ──────────────────────────────────────────────────

class JobListingListView(generics.ListAPIView):
    serializer_class = JobListingSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['job_type', 'is_active']
    search_fields = ['title', 'description']

    def get_queryset(self):
        return JobListing.objects.filter(is_active=True)


class JobListingDetailView(generics.RetrieveAPIView):
    serializer_class = JobListingSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    queryset = JobListing.objects.filter(is_active=True)


class JobListingAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    queryset = JobListing.objects.all().order_by('-created_at')
    serializer_class = JobListingSerializer
    permission_classes = [IsEditor]


class JobListingAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = JobListing.objects.all()
    serializer_class = JobListingSerializer
    permission_classes = [IsEditor]
    lookup_field = 'slug'


# ─── Courses ───────────────────────────────────────────────

class CourseListView(generics.ListAPIView):
    serializer_class = CourseSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['level', 'is_active']

    def get_queryset(self):
        return Course.objects.filter(is_active=True)


class CourseDetailView(generics.RetrieveAPIView):
    serializer_class = CourseSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    queryset = Course.objects.filter(is_active=True)


class CourseAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [IsEditor]


class CourseAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [IsEditor]
    lookup_field = 'slug'


# ─── Gallery ───────────────────────────────────────────────

class GalleryAlbumListView(generics.ListAPIView):
    """Public: published albums list."""
    serializer_class   = GalleryAlbumSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        from django.db.models import Count
        return (
            GalleryAlbum.objects
            .filter(is_published=True)
            .annotate(photo_count=Count('images'))
            .order_by('order', '-created_at')
        )


class GalleryAlbumPublicDetailView(generics.RetrieveAPIView):
    """Public: album with all images."""
    serializer_class   = GalleryAlbumDetailSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        return GalleryAlbum.objects.filter(is_published=True)


class GalleryAlbumAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    """Admin: list all albums, create album."""
    serializer_class   = GalleryAlbumSerializer
    permission_classes = [IsEditor]

    def get_queryset(self):
        from django.db.models import Count
        return (
            GalleryAlbum.objects
            .annotate(photo_count=Count('images'))
            .order_by('order', '-created_at')
        )


class GalleryAlbumAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    """Admin: get / update / delete album."""
    serializer_class   = GalleryAlbumSerializer
    permission_classes = [IsEditor]
    queryset           = GalleryAlbum.objects.all()


class GalleryAlbumImagesView(ActivityLogMixin, generics.ListCreateAPIView):
    """Admin: list images in an album; add image."""
    serializer_class   = GalleryImageSerializer
    permission_classes = [IsEditor]

    def get_queryset(self):
        return GalleryImage.objects.filter(album_id=self.kwargs['album_id'])

    def perform_create(self, serializer):
        from django.shortcuts import get_object_or_404
        album = get_object_or_404(GalleryAlbum, pk=self.kwargs['album_id'])
        serializer.save(album=album)


class GalleryImageAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    """Admin: update / delete a gallery image."""
    serializer_class   = GalleryImageSerializer
    permission_classes = [IsEditor]
    queryset           = GalleryImage.objects.all()


class GalleryUploadPresignView(APIView):
    """Return a presigned S3 PUT URL for direct browser upload."""
    permission_classes = [IsEditor]

    def post(self, request):
        import uuid, boto3, os
        from datetime import datetime
        filename     = request.data.get('filename', 'image.jpg')
        content_type = request.data.get('content_type', 'image/jpeg')
        ext  = filename.rsplit('.', 1)[-1].lower() if '.' in filename else 'jpg'
        now  = datetime.now()
        key  = f"gallery/{now.year}/{now.month:02d}/{uuid.uuid4().hex}.{ext}"
        try:
            s3 = boto3.client(
                's3',
                region_name=os.environ.get('AWS_S3_REGION_NAME', 'ap-south-1'),
                aws_access_key_id=os.environ.get('AWS_ACCESS_KEY_ID'),
                aws_secret_access_key=os.environ.get('AWS_SECRET_ACCESS_KEY'),
            )
            upload_url = s3.generate_presigned_url(
                'put_object',
                Params={
                    'Bucket':      os.environ.get('AWS_STORAGE_BUCKET_NAME'),
                    'Key':         key,
                    'ContentType': content_type,
                },
                ExpiresIn=900,
            )
            return Response({'upload_url': upload_url, 'key': key})
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


# Legacy public endpoint (kept for backwards compat)
class GalleryImageListView(generics.ListAPIView):
    serializer_class   = GalleryImageSerializer
    permission_classes = [AllowAny]
    queryset           = GalleryImage.objects.all()


# ─── Projects ──────────────────────────────────────────────

class ProjectListView(generics.ListAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]
    queryset = Project.objects.all()


class ProjectDetailView(generics.RetrieveAPIView):
    serializer_class = ProjectSerializer
    permission_classes = [AllowAny]
    lookup_field = 'slug'
    queryset = Project.objects.all()


# ─── Collaborators ─────────────────────────────────────────

class CollaboratorListView(generics.ListAPIView):
    serializer_class = CollaboratorSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['category', 'is_active']
    queryset = Collaborator.objects.filter(is_active=True)


# ─── Trust Stats ───────────────────────────────────────────

class TrustStatListView(generics.ListAPIView):
    serializer_class = TrustStatSerializer
    permission_classes = [AllowAny]
    queryset = TrustStat.objects.all()


# ─── Achievements ──────────────────────────────────────────

class AchievementListView(generics.ListAPIView):
    serializer_class = AchievementSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['is_featured']
    queryset = Achievement.objects.all()


# ─── Testimonials ──────────────────────────────────────────

class TestimonialListView(generics.ListAPIView):
    serializer_class = TestimonialSerializer
    permission_classes = [AllowAny]
    queryset = Testimonial.objects.filter(is_active=True)


# ─── Team ──────────────────────────────────────────────────

class TeamMemberListView(generics.ListAPIView):
    serializer_class = TeamMemberSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['department']

    def get_queryset(self):
        return TeamMember.objects.all()


class TeamMemberAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    serializer_class = TeamMemberSerializer
    permission_classes = [IsEditor]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['department']
    search_fields = ['name', 'designation', 'role_title']

    def get_queryset(self):
        return TeamMember.objects.all()


class TeamMemberAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TeamMemberSerializer
    permission_classes = [IsEditor]
    queryset = TeamMember.objects.all()


# ─── Site Settings ─────────────────────────────────────────

# Default keys seeded on first load
SETTINGS_DEFAULTS = [
    # General
    ('site_name',         'Mosaique',                        'general', False),
    ('main_site_url',     'https://mosaique.link',           'general', False),
    ('academy_url',       'https://nihon-go.academy',        'general', False),
    ('contact_email',     '',                                'general', False),
    ('whatsapp_number',   '',                                'general', False),
    ('address',           '1st Floor, 116/6, 11th Cross Rd, Malleshwaram, Bengaluru 560 003', 'general', False),
    ('tagline',           'Your Gateway to Japan',           'general', False),
    # Email / SMTP
    ('smtp_host',         'smtp.gmail.com',                  'email', False),
    ('smtp_port',         '587',                             'email', False),
    ('smtp_user',         '',                                'email', False),
    ('smtp_password',     '',                                'email', True),
    ('smtp_tls',          'true',                            'email', False),
    ('email_from',        '',                                'email', False),
    # Analytics & SEO
    ('ga4_measurement_id',       '',                         'analytics', False),
    ('google_search_console_id', '',                         'analytics', False),
    ('robots_txt',               'User-agent: *\nAllow: /', 'analytics', False),
    ('sitemap_url',              'https://mosaique.link/sitemap.xml', 'analytics', False),
    ('og_default_image',         '',                         'analytics', False),
    # AWS S3
    ('aws_bucket_name',   '',                                'storage', False),
    ('aws_region',        'ap-south-1',                      'storage', False),
    ('aws_access_key',    '',                                'storage', True),
    ('aws_secret_key',    '',                                'storage', True),
    ('aws_presigned_expiry', '3600',                         'storage', False),
    # Automation
    ('n8n_webhook_base_url', '',                             'automation', False),
    ('n8n_auth_token',       '',                             'automation', True),
    # Security
    ('jwt_access_lifetime_minutes',  '60',                   'security', False),
    ('jwt_refresh_lifetime_days',    '7',                    'security', False),
    ('cors_allowed_origins',         'http://localhost:3000,http://localhost:3001', 'security', False),
    ('rate_limit_public_posts',      '10/m',                 'security', False),
    # Social Media
    ('linkedin_access_token', '',      'social', True),
    ('linkedin_person_urn',   '',      'social', False),
    ('linkedin_enabled',      'false', 'social', False),
    # AI Assistant
    ('ai_enabled',      'false',                 'ai', False),
    ('ai_provider',     'claude',                'ai', False),
    ('ai_api_key',      '',                      'ai', True),
    ('ai_model',        '',                      'ai', False),
    ('ai_max_tokens',   '1500',                  'ai', False),
    ('ai_temperature',  '0.7',                   'ai', False),
    # Permissions — defaults per role (true = allowed)
    # EDITOR
    ('perm_dashboard_EDITOR',    'true',  'permissions', False),
    ('perm_analytics_EDITOR',    'true',  'permissions', False),
    ('perm_enrollments_EDITOR',  'false', 'permissions', False),
    ('perm_enquiries_EDITOR',    'false', 'permissions', False),
    ('perm_applications_EDITOR', 'false', 'permissions', False),
    ('perm_partners_EDITOR',     'false', 'permissions', False),
    ('perm_blog_EDITOR',         'true',  'permissions', False),
    ('perm_articles_EDITOR',     'true',  'permissions', False),
    ('perm_courses_EDITOR',      'true',  'permissions', False),
    ('perm_jobs_EDITOR',         'true',  'permissions', False),
    ('perm_gallery_EDITOR',      'true',  'permissions', False),
    ('perm_testimonials_EDITOR', 'true',  'permissions', False),
    ('perm_team_EDITOR',         'true',  'permissions', False),
    ('perm_trainers_EDITOR',     'true',  'permissions', False),
    ('perm_alumni_EDITOR',       'true',  'permissions', False),
    ('perm_users_EDITOR',        'false', 'permissions', False),
    ('perm_settings_EDITOR',     'false', 'permissions', False),
    ('perm_ai_EDITOR',           'true',  'permissions', False),
    # HR
    ('perm_dashboard_HR',        'true',  'permissions', False),
    ('perm_analytics_HR',        'false', 'permissions', False),
    ('perm_enrollments_HR',      'true',  'permissions', False),
    ('perm_enquiries_HR',        'true',  'permissions', False),
    ('perm_applications_HR',     'true',  'permissions', False),
    ('perm_partners_HR',         'true',  'permissions', False),
    ('perm_blog_HR',             'false', 'permissions', False),
    ('perm_articles_HR',         'false', 'permissions', False),
    ('perm_courses_HR',          'false', 'permissions', False),
    ('perm_jobs_HR',             'true',  'permissions', False),
    ('perm_gallery_HR',          'false', 'permissions', False),
    ('perm_testimonials_HR',     'false', 'permissions', False),
    ('perm_team_HR',             'false', 'permissions', False),
    ('perm_trainers_HR',         'false', 'permissions', False),
    ('perm_alumni_HR',           'false', 'permissions', False),
    ('perm_users_HR',            'false', 'permissions', False),
    ('perm_settings_HR',         'false', 'permissions', False),
    ('perm_ai_HR',               'false', 'permissions', False),
    # VIEWER
    ('perm_dashboard_VIEWER',    'true',  'permissions', False),
    ('perm_analytics_VIEWER',    'true',  'permissions', False),
    ('perm_enrollments_VIEWER',  'false', 'permissions', False),
    ('perm_enquiries_VIEWER',    'false', 'permissions', False),
    ('perm_applications_VIEWER', 'false', 'permissions', False),
    ('perm_partners_VIEWER',     'false', 'permissions', False),
    ('perm_blog_VIEWER',         'false', 'permissions', False),
    ('perm_articles_VIEWER',     'false', 'permissions', False),
    ('perm_courses_VIEWER',      'false', 'permissions', False),
    ('perm_jobs_VIEWER',         'false', 'permissions', False),
    ('perm_gallery_VIEWER',      'false', 'permissions', False),
    ('perm_testimonials_VIEWER', 'false', 'permissions', False),
    ('perm_team_VIEWER',         'false', 'permissions', False),
    ('perm_trainers_VIEWER',     'false', 'permissions', False),
    ('perm_alumni_VIEWER',       'false', 'permissions', False),
    ('perm_users_VIEWER',        'false', 'permissions', False),
    ('perm_settings_VIEWER',     'false', 'permissions', False),
    ('perm_ai_VIEWER',           'false', 'permissions', False),
]


class SiteSettingsView(APIView):
    permission_classes = [IsAdmin]

    def _seed_defaults(self):
        for key, default_val, group, is_secret in SETTINGS_DEFAULTS:
            SiteSettings.objects.get_or_create(
                key=key,
                defaults={'value': default_val, 'group': group, 'is_secret': is_secret},
            )

    def get(self, request):
        self._seed_defaults()
        qs = SiteSettings.objects.all()
        result = {}
        for s in qs:
            result[s.key] = {
                'value':     '' if s.is_secret and s.value else s.value,
                'group':     s.group,
                'is_secret': s.is_secret,
            }
        return Response(result)

    def patch(self, request):
        updates = request.data  # {key: value, ...}
        if not isinstance(updates, dict):
            return Response({'detail': 'Expected a dict.'}, status=status.HTTP_400_BAD_REQUEST)
        for key, value in updates.items():
            SiteSettings.objects.filter(key=key).update(value=value)
        return Response({'detail': 'Settings saved.'})


class SmtpTestView(APIView):
    permission_classes = [IsAdmin]

    def post(self, request):
        from django.core.mail import send_mail
        to_email = request.data.get('to_email', request.user.email)
        try:
            send_mail(
                subject='Mosaique SMTP Test',
                message='This is a test email from your Mosaique admin panel.',
                from_email=None,
                recipient_list=[to_email],
                fail_silently=False,
            )
            return Response({'detail': f'Test email sent to {to_email}.'})
        except Exception as e:
            return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)


class LinkedInTestView(APIView):
    permission_classes = [IsAdmin]

    def post(self, request):
        from .linkedin import verify_linkedin_token
        token = request.data.get('token', '').strip()
        if not token:
            obj = SiteSettings.objects.filter(key='linkedin_access_token').first()
            token = obj.value if obj else ''
        if not token:
            return Response({'detail': 'No access token provided.'}, status=status.HTTP_400_BAD_REQUEST)
        success, result = verify_linkedin_token(token)
        if success:
            return Response({'detail': f'Connected! Your LinkedIn person ID: {result}', 'person_id': result})
        return Response({'detail': result}, status=status.HTTP_400_BAD_REQUEST)


class AIGenerateView(APIView):
    """
    POST /api/v1/cms/admin/ai/generate/
    Body: { prompt: str, type: str }
    type: blog_post | job_description | article | excerpt | general
    """
    permission_classes = [IsEditor]

    def post(self, request):
        from .ai_generate import generate_content
        prompt       = (request.data.get('prompt') or '').strip()
        context_type = request.data.get('type', 'general')
        if not prompt:
            return Response({'detail': 'prompt is required.'}, status=status.HTTP_400_BAD_REQUEST)
        try:
            text = generate_content(prompt, context_type)
            return Response({'text': text})
        except ValueError as e:
            return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'detail': f'AI request failed: {e}'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


class AITestView(APIView):
    permission_classes = [IsAdmin]

    def post(self, request):
        from .ai_generate import verify_ai_connection
        provider = request.data.get('provider', '').strip()
        api_key  = request.data.get('api_key',  '').strip()
        model    = request.data.get('model',    '').strip()
        if not provider or not api_key:
            return Response({'detail': 'provider and api_key are required.'}, status=status.HTTP_400_BAD_REQUEST)
        success, message = verify_ai_connection(provider, api_key, model)
        if success:
            return Response({'detail': message})
        return Response({'detail': message}, status=status.HTTP_400_BAD_REQUEST)


class BlogPublishView(APIView):
    """
    POST /api/v1/cms/admin/blogs/<pk>/publish/
    Body: { post_to_linkedin: bool }
    Publishes the post. Optionally posts to LinkedIn.
    """
    permission_classes = [IsEditor]

    def post(self, request, pk):
        from django.shortcuts import get_object_or_404
        post = get_object_or_404(BlogPost, pk=pk)

        already_published = post.is_published
        post.is_published = True
        post.save()

        result = {
            'detail': 'Published successfully.',
            'already_published': already_published,
            'linkedin': None,
        }

        if request.data.get('post_to_linkedin'):
            from .linkedin import post_article_to_linkedin
            success, msg = post_article_to_linkedin(post)
            result['linkedin'] = {'success': success, 'message': msg}

        return Response(result)
