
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
