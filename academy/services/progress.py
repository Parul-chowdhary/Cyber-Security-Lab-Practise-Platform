from django.utils import timezone
from academy.models import Completion,DailyActivity,Notification
def record_completion(user,challenge,points,attempts=1):
 c,created=Completion.objects.get_or_create(user=user,challenge=challenge,defaults={'awarded_points':points,'attempts':attempts})
 if created:
  a,_=DailyActivity.objects.get_or_create(user=user,date=timezone.localdate());a.completions+=1;a.points+=points;a.save();Notification.objects.create(user=user,title='Lab completed',message=f'You completed {challenge.title} and earned {points} points.',kind='success',action_url=f'/challenges/{challenge.slug}/')
 return c,created
