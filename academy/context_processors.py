from django.conf import settings
def platform_context(request):return {'platform_name':'NullByte Range','platform_version':'2.0','lab_session_minutes':settings.LAB_SESSION_MINUTES}
