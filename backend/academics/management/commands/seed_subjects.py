
from django.core.management.base import BaseCommand
from academics.models import ExamType, Subject


class Command(BaseCommand):
    help = "Add default JAMB and WAEC subjects"

    def handle(self, *args, **options):
        subjects = {
            "jamb": [
                "Use of English",
                "Mathematics",
                "Physics",
                "Chemistry",
                "Biology",
                "Economics",
                "Government",
                "Literature in English",
                "Commerce",
                "Accounting",
                "Geography",
                "Agricultural Science",
                "Computer Studies",
            ],
            "waec": [
                "English Language",
                "Mathematics",
                "Further Mathematics",
                "Physics",
                "Chemistry",
                "Biology",
                "Economics",
                "Government",
                "Literature in English",
                "Commerce",
                "Financial Accounting",
                "Geography",
                "Agricultural Science",
                "Computer Studies",
                "Civic Education",
            ],
        }

        for exam_code, subject_names in subjects.items():
            exam = ExamType.objects.get(code=exam_code)

            for name in subject_names:
                code = name.lower().replace(" ", "-").replace(",", "")

                Subject.objects.update_or_create(
                    exam_type=exam,
                    code=code,
                    defaults={
                        "name": name,
                        "is_active": True,
                    },
                )

            self.stdout.write(
                self.style.SUCCESS(
                    f"Subjects added for {exam.name}"
                )
            )
