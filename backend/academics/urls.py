

from django.urls import path

from .views import (
    ExamTypeListView,
    SubjectListView,
    QuestionListView,
    AdminQuestionListCreateView,
    AdminQuestionDetailView,
    AnswerCheckView,  
    QuestionSubmissionCreateView,
)


urlpatterns = [
    path(
        "exam-types/",
        ExamTypeListView.as_view(),
        name="exam-types",
    ),
    path(
        "subjects/",
        SubjectListView.as_view(),
        name="subjects",
    ),
    path(
        "questions/",
        QuestionListView.as_view(),
        name="questions",
    ),
    path(
        "admin/questions/",
        AdminQuestionListCreateView.as_view(),
        name="admin-questions",
    ),
    path(
        "admin/questions/<int:pk>/",
        AdminQuestionDetailView.as_view(),
        name="admin-question-detail",
    ),
path(
    "questions/check-answer/",
    AnswerCheckView.as_view(),
    name="check-answer",
),
    path(
        "contributions/",
        QuestionSubmissionCreateView.as_view(),
        name="question-contributions",
    ),
]
