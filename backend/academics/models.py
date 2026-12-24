
from django.db import models


class ExamType(models.Model):
    name = models.CharField(max_length=50, unique=True)
    code = models.SlugField(max_length=20, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class Subject(models.Model):
    exam_type = models.ForeignKey(
        ExamType,
        on_delete=models.CASCADE,
        related_name="subjects"
    )
    name = models.CharField(max_length=100)
    code = models.SlugField(max_length=30)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ["name"]
        unique_together = ("exam_type", "code")

    def __str__(self):
        return f"{self.name} ({self.exam_type.code.upper()})"


class Topic(models.Model):
    subject = models.ForeignKey(
        Subject,
        on_delete=models.CASCADE,
        related_name="topics"
    )
    name = models.CharField(max_length=150)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]
        unique_together = ("subject", "name")

    def __str__(self):
        return f"{self.subject.name} - {self.name}"


class Question(models.Model):

    class Difficulty(models.TextChoices):
        EASY = "easy", "Easy"
        MEDIUM = "medium", "Medium"
        HARD = "hard", "Hard"

    class Option(models.TextChoices):
        A = "A", "Option A"
        B = "B", "Option B"
        C = "C", "Option C"
        D = "D", "Option D"

    subject = models.ForeignKey(
        Subject,
        on_delete=models.CASCADE,
        related_name="questions"
    )

    topic = models.ForeignKey(
        Topic,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="questions"
    )

    question_text = models.TextField()

    option_a = models.TextField()
    option_b = models.TextField()
    option_c = models.TextField()
    option_d = models.TextField()

    correct_option = models.CharField(
        max_length=1,
        choices=Option.choices
    )

    explanation = models.TextField(blank=True)

    difficulty = models.CharField(
        max_length=10,
        choices=Difficulty.choices,
        default=Difficulty.MEDIUM
    )

    exam_year = models.PositiveIntegerField(
        null=True,
        blank=True
    )

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        indexes = [
            models.Index(fields=["subject", "is_active"]),
            models.Index(fields=["topic", "is_active"]),
            models.Index(fields=["difficulty"]),
        ]

    def __str__(self):
        return f"{self.subject.name}: {self.question_text[:60]}"

from django.db import models
from django.conf import settings
from django.core.validators import FileExtensionValidator


def question_upload_path(instance, filename):
    return f"question_submissions/{filename}"


class QuestionSubmission(models.Model):

    EXAM_CHOICES = [
        ("JAMB", "JAMB"),
        ("WAEC", "WAEC"),
        ("NECO", "NECO"),
        ("OTHER", "Other"),
    ]

    STATUS_CHOICES = [
        ("PENDING", "Pending Review"),
        ("APPROVED", "Approved"),
        ("REJECTED", "Rejected"),
    ]

    OPTION_CHOICES = [
        ("A", "Option A"),
        ("B", "Option B"),
        ("C", "Option C"),
        ("D", "Option D"),
        ("E", "Option E"),
    ]

    contributor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="question_submissions",
    )

    examination = models.CharField(
        max_length=20,
        choices=EXAM_CHOICES,
    )

    subject = models.CharField(max_length=100)

    topic = models.CharField(
        max_length=200,
        blank=True,
    )

    question_text = models.TextField(blank=True)

    options = models.JSONField(default=list, blank=True)

    correct_answer = models.CharField(
        max_length=5,
        choices=OPTION_CHOICES,
        blank=True,
    )

    explanation = models.TextField(blank=True)

    uploaded_file = models.FileField(
        upload_to=question_upload_path,
        blank=True,
        null=True,
        validators=[
            FileExtensionValidator(
                allowed_extensions=[
                    "pdf",
                    "doc",
                    "docx",
                    "jpg",
                    "jpeg",
                    "png",
                ]
            )
        ],
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="PENDING",
    )

    submitted_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.examination} - {self.subject} - {self.status}"

