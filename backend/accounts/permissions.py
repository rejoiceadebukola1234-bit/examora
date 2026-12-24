
from rest_framework.permissions import BasePermission


class IsExamoraAdmin(BasePermission):
    """
    Allows access only to Examora administrators.
    """

    message = "Administrator access is required."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if not user.is_active or not user.is_staff:
            return False

        try:
            return user.profile.role == "admin"
        except AttributeError:
            return False


class IsExamoraStaff(BasePermission):
    """
    Allows access to Examora administrators and staff.
    """

    message = "Staff access is required."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if not user.is_active or not user.is_staff:
            return False

        try:
            return user.profile.role in ("admin", "staff")
        except AttributeError:
            return False


class IsStudent(BasePermission):
    """
    Allows access only to active student accounts.
    """

    message = "Student access is required."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if not user.is_active:
            return False

        try:
            return user.profile.role == "student"
        except AttributeError:
            return False
