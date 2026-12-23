
from django.urls import path

from .views import ExamTypeListView, SubjectListView


urlpatterns = [
    path("exam-types/", ExamTypeListView.as_view(), name="exam-types"),
    path("subjects/", SubjectListView.as_view(), name="subjects"),
]
