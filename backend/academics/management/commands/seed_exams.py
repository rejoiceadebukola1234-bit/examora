
from django.core.management.base import BaseCommand
from academics.models import ExamType


class Command(BaseCommand):
    help = "Add default examination types"

    def handle(self, *args, **options):
        exams = [
            {
                "name": "Joint Admissions and Matriculation Board",
                "code": "jamb",
                "description": "UTME examination preparation",
            },
            {
                "name": "West African Examinations Council",
                "code": "waec",
                "description": "WASSCE examination preparation",
            },
        ]

        for exam in exams:
            obj, created = ExamType.objects.update_or_create(
                code=exam["code"],
                defaults=exam,
            )

            status = "Created" if created else "Updated"
            self.stdout.write(f"{status}: {obj.name}")
