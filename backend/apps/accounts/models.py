from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        ADMIN = 'ADMIN', 'Admin'
        EDITOR = 'EDITOR', 'Editor'
        HR = 'HR', 'HR'
        VIEWER = 'VIEWER', 'Viewer'

    role = models.CharField(max_length=10, choices=Role.choices, default=Role.VIEWER)
    phone = models.CharField(max_length=15, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f'{self.username} ({self.role})'

    @property
    def is_admin(self):
        return self.role == self.Role.ADMIN

    @property
    def is_editor(self):
        return self.role in [self.Role.ADMIN, self.Role.EDITOR]

    @property
    def is_hr(self):
        return self.role in [self.Role.ADMIN, self.Role.HR]
