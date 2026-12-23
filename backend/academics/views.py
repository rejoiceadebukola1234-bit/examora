
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import ExamType, Subject
from .serializers import ExamTypeSerializer, SubjectSerializer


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
