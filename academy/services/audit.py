from academy.models import AuditLog
def client_ip(request):return request.META.get('REMOTE_ADDR') or None
def record_audit(request,action,obj=None,metadata=None):return AuditLog.objects.create(actor=request.user if request.user.is_authenticated else None,action=action,object_type=obj.__class__.__name__ if obj else '',object_id=str(getattr(obj,'pk','')) if obj else '',metadata=metadata or {},request_id=getattr(request,'request_id',''),ip_address=client_ip(request))
