
from rest_framework import serializers
from .models import ExamType, Subject, Topic


class TopicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Topic
        fields = [
            "id",
            "name",
            "description",
            "order",
        ]


class SubjectSerializer(serializers.ModelSerializer):
    topics = TopicSerializer(many=True, read_only=True)
    exam_type_name = serializers.CharField(
        source="exam_type.name",
        read_only=True
    )

    class Meta:
        model = Subject
        fields = [
            "id",
            "name",
            "code",
            "description",
            "is_active",
            "exam_type",
            "exam_type_name",
            "topics",
        ]


class ExamTypeSerializer(serializers.ModelSerializer):
    subjects = SubjectSerializer(many=True, read_only=True)

    class Meta:
        model = ExamType
        fields = [
            "id",
            "name",
            "code",
            "description",
            "subjects",
        ]
