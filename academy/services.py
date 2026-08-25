import secrets
from datetime import timedelta
from django.conf import settings
from django.utils import timezone
from .models import LabSession
def start_lab(user,challenge):
 session=LabSession.objects.create(user=user,challenge=challenge,expires_at=timezone.now()+timedelta(minutes=45))
 if not challenge.docker_image:
  session.state='running';session.access_url=f'/labs/{challenge.slug}/simulation/';session.save();return session
 try:
  import docker
  client=docker.from_env();container=client.containers.run(challenge.docker_image,detach=True,remove=True,network_mode='none',mem_limit='256m',nano_cpus=500_000_000,pids_limit=80,read_only=True,tmpfs={'/tmp':'rw,noexec,nosuid,size=32m'},ports={f'{challenge.internal_port}/tcp':None},labels={'cyberrange.user':str(user.pk),'cyberrange.session':str(session.pk)},environment={'LAB_NONCE':secrets.token_urlsafe(16)})
  container.reload();port=container.attrs['NetworkSettings']['Ports'][f'{challenge.internal_port}/tcp'][0]['HostPort'];session.container_id=container.id;session.access_url=f'http://127.0.0.1:{port}';session.state='running'
 except Exception:session.state='error'
 session.save();return session
def stop_lab(session):
 if session.container_id:
  try:
   import docker;docker.from_env().containers.get(session.container_id).stop(timeout=2)
  except Exception:pass
 session.state='stopped';session.stopped_at=timezone.now();session.save(update_fields=['state','stopped_at'])
