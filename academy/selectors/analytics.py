from academy.models import Attempt,Completion,LabSession
def user_analytics(user):
 a=Attempt.objects.filter(user=user);n=a.count();return {'attempt_count':n,'accuracy':round(a.filter(correct=True).count()/n*100,1) if n else 0,'session_count':LabSession.objects.filter(user=user).count(),'completion_count':Completion.objects.filter(user=user).count()}
