
from django.contrib.auth.models import User
from rest_framework import serializers


class RegisterSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(
        write_only=True,
        max_length=150
    )

    password = serializers.CharField(
        write_only=True,
        min_length=8,
        style={"input_type": "password"}
    )

    class Meta:
        model = User
        fields = ["id", "full_name", "email", "password"]

    def validate_email(self, value):
        email = value.strip().lower()

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return email

    def create(self, validated_data):
        full_name = validated_data.pop("full_name").strip()
        password = validated_data.pop("password")
        email = validated_data.pop("email")

        user = User.objects.create_user(
            username=email,
            email=email,
            first_name=full_name,
            password=password
        )

        return user


class StudentSerializer(serializers.ModelSerializer):
    full_name = serializers.CharField(
        source="first_name",
        read_only=True
    )

    class Meta:
        model = User
        fields = ["id", "full_name", "email"]
