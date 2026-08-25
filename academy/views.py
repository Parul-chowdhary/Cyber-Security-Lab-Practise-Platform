import hmac
from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.db import transaction
from django.db.models import Sum
from django.utils import timezone
from django.http import JsonResponse
from django.shortcuts import get_object_or_404,redirect,render
from django.views.decorators.http import require_POST
from .forms import FlagForm,NoteForm,ProfileForm,RegisterForm
from .models import Bookmark,Challenge,Hint,HintUse,LabSession,Note,Notification,UserProfile
from .selectors.analytics import user_analytics
from .selectors.catalog import challenge_catalog,dashboard_snapshot
from .services.audit import client_ip,record_audit
from .services.labs import start_lab,stop_lab
from .services.progress import record_completion

def home(request):return render(request,'academy/home.html',{'featured':Challenge.objects.filter(published=True,featured=True).select_related('category')[:6]})
def register(request):
 if request.user.is_authenticated:
  return redirect('dashboard')
 form=RegisterForm(request.POST or None)
 if request.method=='POST' and form.is_valid():
  # Keep account creation atomic so a profile/audit failure can never leave
  # behind a half-created Django user that cannot complete registration.
  with transaction.atomic():
   user=form.save()
   UserProfile.objects.create(user=user)
   record_audit(request,'account.registered',user)
   login(request,user,backend='django.contrib.auth.backends.ModelBackend')
   messages.success(request,'Account created successfully. Welcome to NullByte Range.')
   return redirect('dashboard')
 return render(request,'registration/register.html',{'form':form})
@login_required
def dashboard(request):
 c=dashboard_snapshot(request.user);c['analytics']=user_analytics(request.user);c['active_sessions']=LabSession.objects.filter(user=request.user,state__in=['starting','running']).select_related('challenge')[:5];return render(request,'academy/dashboard.html',c)
@login_required
def catalog(request):
 filters={k:request.GET.get(k,'') for k in ['q','difficulty','mode']};qs=challenge_catalog(filters);return render(request,'academy/catalog.html',{'challenges':qs,'completed_ids':set(request.user.completions.values_list('challenge_id',flat=True))})
@login_required
def challenge(request,slug):
 item=get_object_or_404(Challenge.objects.select_related('category','learning_path').prefetch_related('hints','objectives'),slug=slug,published=True);used=set(HintUse.objects.filter(user=request.user,hint__challenge=item).values_list('hint_id',flat=True));session=LabSession.objects.filter(user=request.user,challenge=item,state__in=['starting','running']).first();form=FlagForm(request.POST or None);note,_=Note.objects.get_or_create(user=request.user,challenge=item)
 if request.method=='POST' and 'flag' in request.POST and form.is_valid():
  submitted=form.cleaned_data['flag'].strip();correct=hmac.compare_digest(submitted,item.flag);attempt=request.user.attempts.create(challenge=item,submitted_value=submitted[:255],correct=correct,remote_ip=client_ip(request))
  if correct:
   award=max(10,item.points-sum(h.penalty for h in item.hints.all() if h.id in used));attempt.points_at_attempt=award;attempt.save();record_completion(request.user,item,award,request.user.attempts.filter(challenge=item).count());messages.success(request,f'Evidence accepted. {award} points awarded.');return redirect('challenge',slug=slug)
  messages.error(request,'That flag does not match the training scenario.')
 return render(request,'academy/challenge.html',{'challenge':item,'form':form,'completion':request.user.completions.filter(challenge=item).first(),'used_hints':used,'session':session,'note_form':NoteForm(instance=note),'bookmarked':Bookmark.objects.filter(user=request.user,challenge=item).exists()})
@login_required
@require_POST
def reveal_hint(request,pk):
 hint=get_object_or_404(Hint,pk=pk);HintUse.objects.get_or_create(user=request.user,hint=hint);return redirect('challenge',slug=hint.challenge.slug)
@login_required
@require_POST
def lab_start(request,slug):
 item=get_object_or_404(Challenge,slug=slug,published=True);start_lab(request.user,item);return redirect('challenge',slug=slug)
@login_required
@require_POST
def lab_stop(request,pk):
 s=get_object_or_404(LabSession,pk=pk,user=request.user);stop_lab(s);return redirect('challenge',slug=s.challenge.slug)
@login_required
def simulation(request,slug):
 item=get_object_or_404(Challenge,slug=slug,published=True)
 session_id=request.GET.get('session')
 if session_id:
  s=get_object_or_404(LabSession,pk=session_id,user=request.user,challenge=item)
 else:
  s=LabSession.objects.filter(user=request.user,challenge=item,state__in=['starting','running']).first()
  if not s:
   s=start_lab(request.user,item)
 form=FlagForm(request.POST or None)
 note,_=Note.objects.get_or_create(user=request.user,challenge=item)
 completion=request.user.completions.filter(challenge=item).first()
 return render(request,'academy/simulation.html',{'challenge':item,'session':s,'form':form,'note':note,'completion':completion})

@login_required
def leaderboard(request):
 return render(request,'academy/leaderboard.html',{'players':User.objects.annotate(score=Sum('completions__awarded_points')).filter(score__isnull=False).order_by('-score')[:100]})

@login_required
def profile(request):
 p,_=UserProfile.objects.get_or_create(user=request.user)
 f=ProfileForm(request.POST or None,instance=p)
 if request.method=='POST' and f.is_valid():
  f.save()
  messages.success(request,'Profile saved.')
  return redirect('profile')
 return render(request,'academy/profile.html',{'form':f})

@login_required
@require_POST
def save_note(request,slug):
 item=get_object_or_404(Challenge,slug=slug)
 n,_=Note.objects.get_or_create(user=request.user,challenge=item)
 f=NoteForm(request.POST,instance=n)
 if f.is_valid():
  f.save()
  messages.success(request,'Lab note saved.')
 return redirect('challenge',slug=slug)

@login_required
@require_POST
def toggle_bookmark(request,slug):
 item=get_object_or_404(Challenge,slug=slug)
 b,created=Bookmark.objects.get_or_create(user=request.user,challenge=item)
 if not created:
  b.delete()
 return redirect('challenge',slug=slug)

@login_required
def practice_arena(request):
 active=LabSession.objects.filter(user=request.user,state__in=['starting','running'],expires_at__gt=timezone.now()).select_related('challenge').first()
 if active:
  return redirect(f"/labs/{active.challenge.slug}/simulation/?session={active.pk}")
 lab=Challenge.objects.filter(published=True).order_by('order','id').first()
 if lab:
  s=start_lab(request.user,lab)
  return redirect(f"/labs/{lab.slug}/simulation/?session={s.pk}")
 return redirect('catalog')

@login_required
def matrix(request):
 return render(request,'academy/matrix.html')

@login_required
def investigation(request):
 return render(request,'academy/investigation.html')



