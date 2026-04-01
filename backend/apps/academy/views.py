from rest_framework import generics
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend

from .models import Trainer, Alumni
from .serializers import TrainerSerializer, AlumniSerializer
from apps.accounts.permissions import IsEditor
from utils.activity import ActivityLogMixin


class TrainerListView(generics.ListAPIView):
    serializer_class   = TrainerSerializer
    permission_classes = [AllowAny]
    queryset           = Trainer.objects.filter(is_active=True)


class AlumniListView(generics.ListAPIView):
    serializer_class   = AlumniSerializer
    permission_classes = [AllowAny]
    filter_backends    = [DjangoFilterBackend]
    filterset_fields   = ['is_featured', 'industry', 'jlpt_level']
    queryset           = Alumni.objects.all()


# ─── Admin views ────────────────────────────────────────────

class TrainerAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    serializer_class   = TrainerSerializer
    permission_classes = [IsEditor]
    queryset           = Trainer.objects.all().order_by('order', 'name')


class TrainerAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    serializer_class   = TrainerSerializer
    permission_classes = [IsEditor]
    queryset           = Trainer.objects.all()


class AlumniAdminView(ActivityLogMixin, generics.ListCreateAPIView):
    serializer_class   = AlumniSerializer
    permission_classes = [IsEditor]
    queryset           = Alumni.objects.all().order_by('order', '-dispatch_year')


class AlumniAdminDetailView(ActivityLogMixin, generics.RetrieveUpdateDestroyAPIView):
    serializer_class   = AlumniSerializer
    permission_classes = [IsEditor]
    queryset           = Alumni.objects.all()
