from django.contrib import admin
from .models import Trainer, Alumni


@admin.register(Trainer)
class TrainerAdmin(admin.ModelAdmin):
    list_display = ['name', 'specialization', 'experience_years', 'jlpt_level', 'is_active', 'order']
    list_filter = ['is_active', 'jlpt_level']
    search_fields = ['name', 'specialization']
    ordering = ['order']


@admin.register(Alumni)
class AlumniAdmin(admin.ModelAdmin):
    list_display = ['name', 'current_city', 'industry', 'jlpt_level', 'dispatch_year', 'is_featured']
    list_filter = ['is_featured', 'industry', 'jlpt_level']
    search_fields = ['name', 'current_company', 'current_city']
    ordering = ['order']
