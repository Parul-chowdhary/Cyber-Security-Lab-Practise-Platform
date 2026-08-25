from django.core.management.base import BaseCommand
from django.utils import timezone
from academy.models import LabSession
class Command(BaseCommand):
 def handle(self,*args,**opts):
  n=LabSession.objects.filter(state__in=["starting","running"],expires_at__lte=timezone.now()).update(state="expired",stopped_at=timezone.now())
  self.stdout.write(f"Expired {n} sessions.")
