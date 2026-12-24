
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

from django.contrib import admin
from .models import QuestionSubmission


@admin.register(QuestionSubmission)
class QuestionSubmissionAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "examination",
        "subject",
        "topic",
        "status",
        "submitted_at",
    )

    list_filter = (
        "examination",
        "subject",
        "status",
    )

    search_fields = (
        "question_text",
        "subject",
        "topic",
    )

    readonly_fields = (
        "submitted_at",
        "updated_at",
    )

    ordering = ("-submitted_at",)
