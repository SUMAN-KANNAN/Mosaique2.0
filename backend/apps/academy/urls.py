from django.urls import path
from .views import (
    TrainerListView, AlumniListView,
    TrainerAdminView, TrainerAdminDetailView,
    AlumniAdminView, AlumniAdminDetailView,
)

urlpatterns = [
    # Public
    path('trainers/', TrainerListView.as_view(), name='trainer_list'),
    path('alumni/',   AlumniListView.as_view(),  name='alumni_list'),

    # Admin (editor-protected)
    path('admin/trainers/',        TrainerAdminView.as_view(),        name='trainer_admin_list'),
    path('admin/trainers/<int:pk>/', TrainerAdminDetailView.as_view(), name='trainer_admin_detail'),
    path('admin/alumni/',          AlumniAdminView.as_view(),         name='alumni_admin_list'),
    path('admin/alumni/<int:pk>/', AlumniAdminDetailView.as_view(),   name='alumni_admin_detail'),
]
