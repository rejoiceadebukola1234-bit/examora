import json
from rest_framework import serializers
from .models import ExamType, Subject, Topic, Question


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
class QuestionSerializer(serializers.ModelSerializer):
    subject_name = serializers.CharField(
        source="subject.name",
        read_only=True
    )
    topic_name = serializers.CharField(
        source="topic.name",
        read_only=True
    )

    class Meta:
        model = Question
        fields = [
            "id",
            "subject",
            "subject_name",
            "topic",
            "topic_name",
            "question_text",
            "option_a",
            "option_b",
            "option_c",
            "option_d",
            "correct_option",
            "explanation",
            "difficulty",
            "exam_year",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]
class AnswerSubmissionSerializer(serializers.Serializer):
    question_id = serializers.IntegerField()
    selected_option = serializers.ChoiceField(
        choices=["A", "B", "C", "D"]
    )
from .models import QuestionSubmission

class OptionsJSONField(serializers.JSONField):

    def to_internal_value(self, data):
        if isinstance(data, str):
            try:
                data = json.loads(data)
            except json.JSONDecodeError:
                raise serializers.ValidationError(
                    "Options must be valid JSON."
                )

        if not isinstance(data, list):
            raise serializers.ValidationError(
                "Options must be a list."
            )

        return super().to_internal_value(data)

class QuestionSubmissionSerializer(serializers.ModelSerializer):
    options = OptionsJSONField(required=False)
    class Meta:
        model = QuestionSubmission
        fields = [
            "id",
            "examination",
            "subject",
            "topic",
            "question_text",
            "options",
            "correct_answer",
            "explanation",
            "uploaded_file",
            "status",
            "submitted_at",
        ]

        read_only_fields = [
            "id",
            "status",
            "submitted_at",
        ]

    def validate(self, attrs):
        question_text = attrs.get("question_text", "")
        uploaded_file = attrs.get("uploaded_file")

        if not question_text and not uploaded_file:
            raise serializers.ValidationError(
                "Provide a written question or upload a file."
            )

        return attrs