import secrets
class RequestIdMiddleware:
 def __init__(self,get_response):self.get_response=get_response
 def __call__(self,request):
  request.request_id=request.headers.get('X-Request-ID') or secrets.token_hex(8);response=self.get_response(request);response['X-Request-ID']=request.request_id;return response
class SecurityHeadersMiddleware:
 def __init__(self,get_response):self.get_response=get_response
 def __call__(self,request):
  response=self.get_response(request);response.setdefault('Permissions-Policy','camera=(), microphone=(), geolocation=()');response.setdefault('Cross-Origin-Opener-Policy','same-origin');return response
