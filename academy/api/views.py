from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone
from django.views.decorators.http import require_GET,require_POST
from academy.labs.engine import SafeTerminal
from academy.labs.registry import get_scenario
from academy.models import LabEvent,LabSession
from academy.services.labs import heartbeat

def active(request,pk):s=get_object_or_404(LabSession,pk=pk,user=request.user);return heartbeat(s)
@login_required
@require_GET
def session_status(request,pk):
 s=active(request,pk);return JsonResponse({'state':s.state,'remaining_seconds':max(0,int((s.expires_at-timezone.now()).total_seconds())),'request_count':s.request_count})
@login_required
@require_POST
def terminal_command(request,pk):
 s=active(request,pk)
 if s.state!='running':return JsonResponse({'ok':False,'output':'This session is not running.'},status=409)
 cmd=request.POST.get('command','')[:500];scenario=get_scenario(s.challenge.scenario_key or s.challenge.slug);state=dict(s.simulator_state or {});history=list(state.get('history',[]));history.append(cmd);state['history']=history[-100:];result=SafeTerminal(scenario,state).execute(cmd);state.update(result.state_patch);s.simulator_state=state;s.request_count+=1;s.save();LabEvent.objects.create(session=s,event_type=result.event,level='info' if result.ok else 'warning',message='Training terminal command processed.');return JsonResponse({'ok':result.ok,'output':result.output,'state':{'resolved':state.get('resolved',False)}})
@login_required
@require_GET
def session_events(request,pk):
 s=active(request,pk);events=[{'event_type':e.event_type,'level':e.level,'message':e.message,'created_at':e.created_at.isoformat()} for e in s.events.all()[:30]];return JsonResponse({'events':events})
