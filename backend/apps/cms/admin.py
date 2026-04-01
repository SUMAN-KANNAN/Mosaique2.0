from django.contrib import admin
from .models import (
    BlogPost, JobListing, Course, GalleryAlbum, GalleryImage,
    Project, Collaborator, TrustStat, Achievement, Testimonial, TeamMember
)


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'category', 'is_published', 'published_at', 'created_at']
    list_filter = ['is_published', 'category']
    search_fields = ['title', 'excerpt', 'content']
    prepopulated_fields = {'slug': ('title',)}
    ordering = ['-created_at']


@admin.register(JobListing)
class JobListingAdmin(admin.ModelAdmin):
    list_display = ['title', 'job_type', 'location', 'is_active', 'created_at']
    list_filter = ['job_type', 'is_active']
    search_fields = ['title', 'description']
    prepopulated_fields = {'slug': ('title',)}


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ['title', 'level', 'duration', 'price', 'is_active', 'order']
    list_filter = ['level', 'is_active']
    search_fields = ['title', 'description']
    prepopulated_fields = {'slug': ('title',)}
    ordering = ['order']


@admin.register(GalleryAlbum)
class GalleryAlbumAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'is_published', 'order', 'created_at']
    list_filter = ['category', 'is_published']
    search_fields = ['title']
    ordering = ['order']


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ['caption', 'album', 'order', 'created_at']
    list_filter = ['album']
    ordering = ['order']


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ['title', 'is_featured', 'order', 'created_at']
    list_filter = ['is_featured']
    prepopulated_fields = {'slug': ('title',)}
    ordering = ['order']


@admin.register(Collaborator)
class CollaboratorAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'is_active', 'order']
    list_filter = ['category', 'is_active']
    search_fields = ['name']
    ordering = ['category', 'order']


@admin.register(TrustStat)
class TrustStatAdmin(admin.ModelAdmin):
    list_display = ['label', 'value', 'sub_label', 'order']
    ordering = ['order']


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ['title', 'date', 'is_featured', 'order']
    list_filter = ['is_featured']
    ordering = ['order']


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['name', 'role', 'location', 'rating', 'is_active', 'order']
    list_filter = ['is_active', 'rating']
    ordering = ['order']


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ['name', 'role_title', 'designation', 'order']
    ordering = ['order']
