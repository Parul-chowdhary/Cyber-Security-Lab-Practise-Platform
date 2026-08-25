from django.db.models import Count,Q,Sum
from academy.models import Category,Challenge,Completion,LearningPath
def challenge_catalog(filters=None):
 f=filters or {};q=Challenge.objects.filter(published=True).select_related('category','learning_path').prefetch_related('hints','objectives')
 if f.get('q'):q=q.filter(Q(title__icontains=f['q'])|Q(summary__icontains=f['q'])|Q(objective__icontains=f['q']))
 if f.get('difficulty'):q=q.filter(difficulty=f['difficulty'])
 if f.get('mode'):q=q.filter(mode=f['mode'])
 return q
def dashboard_snapshot(user):
 c=Completion.objects.filter(user=user).select_related('challenge');score=c.aggregate(total=Sum('awarded_points'))['total'] or 0;total=Challenge.objects.filter(published=True).count();return {'completed_ids':set(c.values_list('challenge_id',flat=True)),'score':score,'total':total,'completed_count':c.count(),'paths':LearningPath.objects.filter(published=True).annotate(challenge_count=Count('challenges')),'recent_completions':c.order_by('-completed_at')[:6],'progress_percent':round(c.count()/total*100) if total else 0}
