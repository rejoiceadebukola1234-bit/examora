
from django.contrib import admin
from .models import ExamType, Subject, Topic


@admin.register(ExamType)
class ExamTypeAdmin(admin.ModelAdmin):
    list_display = ("name", "code")
    search_fields = ("name", "code")


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ("name", "exam_type", "code", "is_active")
    list_filter = ("exam_type", "is_active")
    search_fields = ("name", "code")


@admin.register(Topic)
class TopicAdmin(admin.ModelAdmin):
    list_display = ("name", "subject", "order")
    list_filter = ("subject",)
    search_fields = ("name", "subject__name")
