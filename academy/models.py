from django.contrib.auth.models import User
from django.core.validators import MinValueValidator,MaxValueValidator
from django.db import models
from django.utils import timezone
class TimeStampedModel(models.Model):
 created_at=models.DateTimeField(auto_now_add=True);updated_at=models.DateTimeField(auto_now=True)
 class Meta:abstract=True
class Category(TimeStampedModel):
 name=models.CharField(max_length=80);slug=models.SlugField(unique=True);icon=models.CharField(max_length=24,default='⌁');description=models.TextField(blank=True);order=models.PositiveIntegerField(default=0);published=models.BooleanField(default=True)
 class Meta:ordering=['order','name'];verbose_name_plural='categories'
 def __str__(self):return self.name
class LearningPath(TimeStampedModel):
 title=models.CharField(max_length=140);slug=models.SlugField(unique=True);description=models.TextField();estimated_hours=models.PositiveIntegerField(default=8);difficulty=models.CharField(max_length=20,default='beginner');order=models.PositiveIntegerField(default=0);published=models.BooleanField(default=True)
 class Meta:ordering=['order','title']
 def __str__(self):return self.title
class Challenge(TimeStampedModel):
 LEVELS=[('beginner','Beginner'),('intermediate','Intermediate'),('advanced','Advanced')];MODES=[('guided','Guided'),('investigation','Investigation'),('incident','Incident Response'),('assessment','Assessment')]
 category=models.ForeignKey(Category,on_delete=models.PROTECT,related_name='challenges');learning_path=models.ForeignKey(LearningPath,on_delete=models.SET_NULL,null=True,blank=True,related_name='challenges');title=models.CharField(max_length=160);slug=models.SlugField(unique=True);summary=models.TextField();objective=models.TextField();theory=models.TextField(blank=True);difficulty=models.CharField(max_length=20,choices=LEVELS);mode=models.CharField(max_length=24,choices=MODES,default='guided');points=models.PositiveIntegerField(default=100);estimated_minutes=models.PositiveIntegerField(default=30);flag=models.CharField(max_length=255);scenario_key=models.CharField(max_length=120,blank=True);docker_image=models.CharField(max_length=180,blank=True);internal_port=models.PositiveIntegerField(default=8000);published=models.BooleanField(default=True);featured=models.BooleanField(default=False);order=models.PositiveIntegerField(default=0)
 class Meta:ordering=['category__order','order','title']
 def __str__(self):return self.title
class ChallengeObjective(TimeStampedModel):
 challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='objectives');title=models.CharField(max_length=180);description=models.TextField(blank=True);order=models.PositiveIntegerField(default=0)
 class Meta:ordering=['order','id']
class Hint(TimeStampedModel):
 challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='hints');title=models.CharField(max_length=120,default='Hint');text=models.TextField();penalty=models.PositiveIntegerField(default=10);order=models.PositiveIntegerField(default=0)
 class Meta:ordering=['order','id']
class Completion(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='completions');challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='completions');awarded_points=models.PositiveIntegerField();attempts=models.PositiveIntegerField(default=1);completed_at=models.DateTimeField(auto_now_add=True)
 class Meta:constraints=[models.UniqueConstraint(fields=['user','challenge'],name='one_completion_per_user')]
class HintUse(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='hint_uses');hint=models.ForeignKey(Hint,on_delete=models.CASCADE,related_name='uses');used_at=models.DateTimeField(auto_now_add=True)
 class Meta:constraints=[models.UniqueConstraint(fields=['user','hint'],name='one_hint_use_per_user')]
class LabSession(TimeStampedModel):
 STATES=[('starting','Starting'),('running','Running'),('stopped','Stopped'),('expired','Expired'),('error','Error')]
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='lab_sessions');challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='lab_sessions');container_id=models.CharField(max_length=128,blank=True);access_url=models.CharField(max_length=500,blank=True);state=models.CharField(max_length=16,choices=STATES,default='starting');expires_at=models.DateTimeField();stopped_at=models.DateTimeField(null=True,blank=True);last_heartbeat_at=models.DateTimeField(null=True,blank=True);simulator_state=models.JSONField(default=dict,blank=True);request_count=models.PositiveIntegerField(default=0)
 class Meta:ordering=['-created_at'];indexes=[models.Index(fields=['user','state']),models.Index(fields=['expires_at'])]
 @property
 def is_active(self):return self.state in {'starting','running'} and self.expires_at>timezone.now()
class LabEvent(TimeStampedModel):
 session=models.ForeignKey(LabSession,on_delete=models.CASCADE,related_name='events');level=models.CharField(max_length=16,default='info');event_type=models.CharField(max_length=80);message=models.CharField(max_length=500);payload=models.JSONField(default=dict,blank=True)
 class Meta:ordering=['-created_at']
class Attempt(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='attempts');challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='attempts');submitted_value=models.CharField(max_length=255,blank=True);correct=models.BooleanField(default=False);points_at_attempt=models.PositiveIntegerField(default=0);remote_ip=models.GenericIPAddressField(null=True,blank=True)
 class Meta:ordering=['-created_at']
class UserProfile(TimeStampedModel):
 user=models.OneToOneField(User,on_delete=models.CASCADE,related_name='profile');display_name=models.CharField(max_length=120,blank=True);bio=models.CharField(max_length=320,blank=True);timezone=models.CharField(max_length=64,default='Asia/Kolkata');preferred_difficulty=models.CharField(max_length=20,default='beginner');daily_goal_minutes=models.PositiveIntegerField(default=30,validators=[MinValueValidator(5),MaxValueValidator(480)]);public_profile=models.BooleanField(default=True)
class Bookmark(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='bookmarks');challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='bookmarks')
 class Meta:constraints=[models.UniqueConstraint(fields=['user','challenge'],name='one_bookmark_per_user_challenge')]
class Note(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='notes');challenge=models.ForeignKey(Challenge,on_delete=models.CASCADE,related_name='notes');body=models.TextField(blank=True)
 class Meta:constraints=[models.UniqueConstraint(fields=['user','challenge'],name='one_note_per_user_challenge')]
class Achievement(TimeStampedModel):
 key=models.SlugField(unique=True);title=models.CharField(max_length=120);description=models.CharField(max_length=300);points=models.PositiveIntegerField(default=0)
class UserAchievement(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='achievements');achievement=models.ForeignKey(Achievement,on_delete=models.CASCADE,related_name='owners');awarded_at=models.DateTimeField(auto_now_add=True)
 class Meta:constraints=[models.UniqueConstraint(fields=['user','achievement'],name='one_achievement_award')]
class Notification(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='notifications');title=models.CharField(max_length=160);message=models.CharField(max_length=500);kind=models.CharField(max_length=32,default='info');read_at=models.DateTimeField(null=True,blank=True);action_url=models.CharField(max_length=500,blank=True)
 class Meta:ordering=['-created_at']
class DailyActivity(TimeStampedModel):
 user=models.ForeignKey(User,on_delete=models.CASCADE,related_name='daily_activity');date=models.DateField();active_minutes=models.PositiveIntegerField(default=0);completions=models.PositiveIntegerField(default=0);points=models.PositiveIntegerField(default=0)
 class Meta:constraints=[models.UniqueConstraint(fields=['user','date'],name='one_activity_row_per_day')];ordering=['-date']
class AuditLog(models.Model):
 actor=models.ForeignKey(User,on_delete=models.SET_NULL,null=True,blank=True,related_name='audit_actions');action=models.CharField(max_length=100);object_type=models.CharField(max_length=100,blank=True);object_id=models.CharField(max_length=100,blank=True);message=models.CharField(max_length=500,blank=True);metadata=models.JSONField(default=dict,blank=True);request_id=models.CharField(max_length=64,blank=True);ip_address=models.GenericIPAddressField(null=True,blank=True);created_at=models.DateTimeField(auto_now_add=True)
 class Meta:ordering=['-created_at']
