from django.contrib import admin
from .models import *
class HintInline(admin.TabularInline):model=Hint;extra=1
class ObjectiveInline(admin.TabularInline):model=ChallengeObjective;extra=1
@admin.register(Challenge)
class ChallengeAdmin(admin.ModelAdmin):list_display=('title','category','difficulty','mode','points','published');list_filter=('category','difficulty','mode','published');search_fields=('title','summary','scenario_key');inlines=[ObjectiveInline,HintInline]
for model in [Category,LearningPath,Completion,HintUse,LabSession,LabEvent,Attempt,UserProfile,Bookmark,Note,Achievement,UserAchievement,Notification,DailyActivity,AuditLog]:
 try:admin.site.register(model)
 except admin.sites.AlreadyRegistered:pass
