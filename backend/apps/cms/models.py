from django.db import models
from django.utils import timezone


class BlogPost(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, max_length=255)
    content = models.TextField()
    excerpt = models.TextField(max_length=500, blank=True)
    seo_title = models.CharField(max_length=70, blank=True)
    meta_description = models.CharField(max_length=160, blank=True)
    og_image_key = models.CharField(max_length=500, blank=True)
    author = models.ForeignKey(
        'accounts.User', on_delete=models.SET_NULL, null=True, related_name='blog_posts'
    )
    category = models.CharField(max_length=100, blank=True)
    tags = models.JSONField(default=list)
    is_published = models.BooleanField(default=False)
    published_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-published_at', '-created_at']

    def __str__(self):
        return self.title

    def save(self, *args, **kwargs):
        if self.is_published and not self.published_at:
            self.published_at = timezone.now()
        super().save(*args, **kwargs)


class JobListing(models.Model):
    class JobType(models.TextChoices):
        FULL_TIME = 'FULL_TIME', 'Full Time'
        PART_TIME = 'PART_TIME', 'Part Time'
        INTERNSHIP = 'INTERNSHIP', 'Internship'
        CONTRACT = 'CONTRACT', 'Contract'

    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, max_length=255)
    description = models.TextField()
    requirements = models.TextField()
    location = models.CharField(max_length=100, default='Bengaluru')
    job_type = models.CharField(max_length=20, choices=JobType.choices, default=JobType.FULL_TIME)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title


class Course(models.Model):
    class Level(models.TextChoices):
        N5 = 'N5', 'JLPT N5'
        N4 = 'N4', 'JLPT N4'
        N3 = 'N3', 'JLPT N3'
        N2 = 'N2', 'JLPT N2'
        N1 = 'N1', 'JLPT N1'
        TECHNICAL = 'TECHNICAL', 'Technical Skills'
        BUSINESS = 'BUSINESS', 'Business Japanese'

    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, max_length=255)
    description = models.TextField()
    duration = models.CharField(max_length=100)
    level = models.CharField(max_length=20, choices=Level.choices)
    price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    thumbnail_key = models.CharField(max_length=500, blank=True)
    features = models.JSONField(default=list)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'level']

    def __str__(self):
        return self.title


class GalleryAlbum(models.Model):
    class Category(models.TextChoices):
        CAMPUS   = 'CAMPUS',   'Campus'
        TRAINING = 'TRAINING', 'Training'
        JAPAN    = 'JAPAN',    'Japan'
        EVENTS   = 'EVENTS',   'Events'
        TEAM     = 'TEAM',     'Team'

    title        = models.CharField(max_length=255)
    description  = models.TextField(blank=True)
    cover_key    = models.CharField(max_length=500, blank=True)
    category     = models.CharField(max_length=20, choices=Category.choices, default=Category.EVENTS)
    is_published = models.BooleanField(default=True)
    order        = models.PositiveIntegerField(default=0)
    created_at   = models.DateTimeField(auto_now_add=True)
    updated_at   = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', '-created_at']

    def __str__(self):
        return self.title


class GalleryImage(models.Model):
    album     = models.ForeignKey(
        GalleryAlbum, on_delete=models.CASCADE,
        related_name='images', null=True, blank=True,
    )
    image_key = models.CharField(max_length=500)
    caption   = models.CharField(max_length=255, blank=True)
    order     = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', 'created_at']

    def __str__(self):
        return self.caption or self.image_key


class Project(models.Model):
    title = models.CharField(max_length=255)
    slug = models.SlugField(unique=True, max_length=255)
    description = models.TextField()
    image_key = models.CharField(max_length=500, blank=True)
    tech_stack = models.JSONField(default=list)
    features = models.JSONField(default=list)
    link = models.URLField(blank=True)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.title


class Collaborator(models.Model):
    class Category(models.TextChoices):
        JAPAN_AGENCY = 'JAPAN_AGENCY', 'Japan Recruitment Agency'
        JAPAN_EMPLOYER = 'JAPAN_EMPLOYER', 'Japan Employer Company'
        UNIVERSITY = 'UNIVERSITY', 'Indian University'
        GOVT = 'GOVT', 'Govt & Skill Programs'

    name = models.CharField(max_length=255)
    logo_key = models.CharField(max_length=500, blank=True)
    website = models.URLField(blank=True)
    category = models.CharField(max_length=20, choices=Category.choices)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['category', 'order']

    def __str__(self):
        return self.name


class TrustStat(models.Model):
    label = models.CharField(max_length=100)
    value = models.CharField(max_length=50)
    sub_label = models.CharField(max_length=150, blank=True)
    order = models.PositiveIntegerField(default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.value} {self.label}'


class Achievement(models.Model):
    title = models.CharField(max_length=255)
    description = models.TextField()
    date = models.DateField(null=True, blank=True)
    image_key = models.CharField(max_length=500, blank=True)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order', '-date']

    def __str__(self):
        return self.title


class Testimonial(models.Model):
    name = models.CharField(max_length=100)
    initials = models.CharField(max_length=3)
    quote = models.TextField()
    role = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    rating = models.PositiveSmallIntegerField(default=5)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.name} — {self.location}'


class TeamMember(models.Model):
    class Department(models.TextChoices):
        MANAGEMENT = 'MANAGEMENT', 'Management'
        HR         = 'HR',         'HR'
        MARKETING  = 'MARKETING',  'Marketing'
        OPERATIONS = 'OPERATIONS', 'Operations'
        TECHNICAL  = 'TECHNICAL',  'Technical'
        ACADEMY    = 'ACADEMY',    'Academy'

    name = models.CharField(max_length=100)
    initials = models.CharField(max_length=3)
    role_title = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    department = models.CharField(
        max_length=20, choices=Department.choices, default=Department.MANAGEMENT
    )
    bio = models.TextField()
    photo_key = models.CharField(max_length=500, blank=True)
    linkedin = models.URLField(blank=True)
    color = models.CharField(max_length=20, default='teal')
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name


class SiteSettings(models.Model):
    class Group(models.TextChoices):
        GENERAL    = 'general',    'General'
        EMAIL      = 'email',      'Email / SMTP'
        ANALYTICS  = 'analytics',  'Analytics & SEO'
        STORAGE    = 'storage',    'AWS S3 Storage'
        AUTOMATION = 'automation', 'Automation / n8n'
        SECURITY   = 'security',   'Security'
        SOCIAL      = 'social',      'Social Media'
        AI          = 'ai',          'AI Assistant'
        PERMISSIONS = 'permissions', 'Permissions'

    key        = models.CharField(max_length=100, unique=True)
    value      = models.TextField(blank=True)
    group      = models.CharField(max_length=20, choices=Group.choices, default=Group.GENERAL)
    is_secret  = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['group', 'key']
        verbose_name_plural = 'Site Settings'

    def __str__(self):
        return f'[{self.group}] {self.key}'
