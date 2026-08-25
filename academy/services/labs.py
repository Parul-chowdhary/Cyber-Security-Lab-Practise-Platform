from datetime import timedelta
from django.conf import settings
from django.utils import timezone
from academy.labs.registry import get_scenario
from academy.models import LabEvent,LabSession
def start_lab(user,challenge):
 old=LabSession.objects.filter(user=user,challenge=challenge,state__in=['starting','running']).first()
 if old and old.expires_at>timezone.now():return old
 scenario=get_scenario(challenge.scenario_key or challenge.slug);s=LabSession.objects.create(user=user,challenge=challenge,expires_at=timezone.now()+timedelta(minutes=settings.LAB_SESSION_MINUTES),simulator_state=scenario.initial_state() if scenario else {},state='running');s.access_url=f'/labs/{challenge.slug}/simulation/?session={s.pk}';s.last_heartbeat_at=timezone.now();s.save();LabEvent.objects.create(session=s,event_type='session.started',message='Isolated practice session started.');return s
def stop_lab(session,reason='user'):
 session.state='stopped';session.stopped_at=timezone.now();session.save();LabEvent.objects.create(session=session,event_type='session.stopped',message=f'Practice session stopped ({reason}).');return session
def heartbeat(session):
 if session.expires_at<=timezone.now() and session.state in {'starting','running'}:session.state='expired';session.stopped_at=timezone.now()
 session.last_heartbeat_at=timezone.now();session.save();return session
