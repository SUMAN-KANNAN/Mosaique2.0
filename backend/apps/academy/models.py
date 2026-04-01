from django.db import models


class Trainer(models.Model):
    name = models.CharField(max_length=100)
    photo_key = models.CharField(max_length=500, blank=True)
    bio = models.TextField()
    specialization = models.CharField(max_length=200)
    experience_years = models.PositiveIntegerField(default=0)
    jlpt_level = models.CharField(max_length=10, blank=True)
    linkedin = models.URLField(blank=True)
    is_active = models.BooleanField(default=True)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.name


class Alumni(models.Model):
    name = models.CharField(max_length=100)
    photo_key = models.CharField(max_length=500, blank=True)
    batch_year = models.PositiveIntegerField()
    current_company = models.CharField(max_length=200, blank=True)
    current_city = models.CharField(max_length=100, blank=True)
    testimonial = models.TextField(blank=True)
    dispatch_year = models.PositiveIntegerField(null=True, blank=True)
    jlpt_level = models.CharField(max_length=10, blank=True)
    industry = models.CharField(max_length=100, blank=True)
    is_featured = models.BooleanField(default=False)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', '-dispatch_year']
        verbose_name_plural = 'Alumni'

    def __str__(self):
        return f'{self.name} — {self.current_city} ({self.dispatch_year})'
