from rest_framework import serializers
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import User


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    """Accept email + password instead of username + password."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Swap the default 'username' field for 'email'
        del self.fields['username']
        self.fields['email'] = serializers.EmailField()

    def validate(self, attrs):
        email = attrs.pop('email', '').strip().lower()
        try:
            user_obj = User.objects.get(email__iexact=email)
            attrs['username'] = user_obj.username
        except User.DoesNotExist:
            # Let the parent raise the standard invalid-credentials error
            attrs['username'] = ''

        data = super().validate(attrs)
        data['role']      = self.user.role
        data['email']     = self.user.email
        data['full_name'] = (
            f"{self.user.first_name} {self.user.last_name}".strip()
            or self.user.username
        )
        data['id'] = self.user.id
        return data

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token['role']  = user.role
        token['email'] = user.email
        return token


class UserSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name',
                  'full_name', 'role', 'phone', 'is_active', 'last_login',
                  'date_joined', 'created_at']
        read_only_fields = ['id', 'created_at', 'last_login', 'date_joined']

    def get_full_name(self, obj):
        return f"{obj.first_name} {obj.last_name}".strip() or obj.username


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'first_name', 'last_name', 'role', 'phone']

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)
