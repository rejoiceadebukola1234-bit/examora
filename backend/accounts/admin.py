
from django.contrib import admin
from .models import UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):

    list_display = (
        "user",
        "role",
        "email_verified",
        "two_factor_enabled",
        "created_at",
    )

    list_filter = (
        "role",
        "email_verified",
        "two_factor_enabled",
    )

    search_fields = (
        "user__email",
        "user__first_name",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )
