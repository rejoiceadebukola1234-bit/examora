from rest_framework.permissions import IsAuthenticated
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from .serializers import (
    QuestionSubmissionSerializer,
    AnswerSubmissionSerializer,
)
from rest_framework import generics, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import ExamType, Subject, Question
from .serializers import (
    ExamTypeSerializer,
    SubjectSerializer,
    QuestionSerializer,
)


class ExamTypeListView(generics.ListAPIView):
    queryset = ExamType.objects.all()
    serializer_class = ExamTypeSerializer
    permission_classes = [AllowAny]


class SubjectListView(generics.ListAPIView):
    serializer_class = SubjectSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Subject.objects.filter(is_active=True)
        exam_code = self.request.query_params.get("exam")

        if exam_code:
            queryset = queryset.filter(
                exam_type__code__iexact=exam_code
            )

        return queryset.select_related("exam_type").prefetch_related(
            "topics"
        )


class StudentQuestionSerializer(QuestionSerializer):
    class Meta(QuestionSerializer.Meta):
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
            "difficulty",
            "exam_year",
        ]


class QuestionListView(generics.ListAPIView):
    serializer_class = StudentQuestionSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Question.objects.filter(
            is_active=True,
            subject__is_active=True,
        ).select_related("subject", "topic", "subject__exam_type")

        exam_code = self.request.query_params.get("exam")
        subject_id = self.request.query_params.get("subject")
        topic_id = self.request.query_params.get("topic")
        difficulty = self.request.query_params.get("difficulty")
        exam_year = self.request.query_params.get("year")

        if exam_code:
            queryset = queryset.filter(
                subject__exam_type__code__iexact=exam_code
            )

        if subject_id:
            queryset = queryset.filter(subject_id=subject_id)

        if topic_id:
            queryset = queryset.filter(topic_id=topic_id)

        if difficulty:
            queryset = queryset.filter(difficulty=difficulty)

        if exam_year:
            queryset = queryset.filter(exam_year=exam_year)

        return queryset


class AdminQuestionListCreateView(generics.ListCreateAPIView):
    queryset = Question.objects.all().select_related("subject", "topic")
    serializer_class = QuestionSerializer
    permission_classes = [IsAdminUser]


class AdminQuestionDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer
    permission_classes = [IsAdminUser]
class AnswerCheckView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = AnswerSubmissionSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        question_id = serializer.validated_data["question_id"]
        selected_option = serializer.validated_data["selected_option"]

        try:
            question = Question.objects.get(
                id=question_id,
                is_active=True,
                subject__is_active=True,
            )
        except Question.DoesNotExist:
            return Response(
                {"error": "Question not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        is_correct = (
            selected_option == question.correct_option
        )

        return Response({
            "question_id": question.id,
            "selected_option": selected_option,
            "is_correct": is_correct,
            "correct_option": question.correct_option,
            "explanation": question.explanation,
        })
class QuestionSubmissionCreateView(generics.CreateAPIView):
    serializer_class = QuestionSubmissionSerializer
    permission_classes = [IsAuthenticated]
    parser_classes = [
        MultiPartParser,
        FormParser,
        JSONParser,
    ]

    def perform_create(self, serializer):
        serializer.save(contributor=self.request.user)