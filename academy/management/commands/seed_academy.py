from django.core.management.base import BaseCommand
from academy.labs.catalog import SCENARIOS
from academy.models import Achievement,Category,Challenge,ChallengeObjective,Hint,LearningPath
META={"web-security":"Web Security","identity-access":"Identity & Access","soc-detection":"SOC & Detection","cloud-security":"Cloud Security","network-defense":"Network Defense","forensics":"Digital Forensics","devsecops":"DevSecOps","cryptography":"Applied Cryptography","api-security":"API Security","incident-response":"Incident Response"}
class Command(BaseCommand):
 help="Seed the complete local NullByte Range curriculum."
 def handle(self,*args,**options):
  cats={};paths={}
  for order,(slug,name) in enumerate(META.items(),1):
   cats[slug],_=Category.objects.update_or_create(slug=slug,defaults={"name":name,"description":f"Defensive {name.lower()} practice with synthetic evidence.","order":order,"published":True})
   paths[slug],_=LearningPath.objects.update_or_create(slug=f"{slug}-path",defaults={"title":f"{name} Operator Path","description":f"Build practical {name.lower()} analysis skills.","estimated_hours":10+order,"order":order,"published":True})
  for row in SCENARIOS:
   c,_=Challenge.objects.update_or_create(slug=row["slug"],defaults={"category":cats[row["category"]],"learning_path":paths[row["category"]],"title":row["title"],"summary":row["summary"],"objective":row["objective"],"theory":"Work from evidence to conclusion. Correlate at least two synthetic sources and record the decisive marker.","difficulty":row["difficulty"],"mode":row["mode"],"points":row["points"],"estimated_minutes":25+(row["idx"]%4)*10,"flag":row["flag"],"scenario_key":row["key"],"published":True,"featured":row["idx"]<=6,"order":row["idx"]})
   ChallengeObjective.objects.update_or_create(challenge=c,order=1,defaults={"title":"Review the scenario briefing and identify relevant evidence sources."})
   ChallengeObjective.objects.update_or_create(challenge=c,order=2,defaults={"title":"Correlate at least two synthetic records before deciding."})
   ChallengeObjective.objects.update_or_create(challenge=c,order=3,defaults={"title":"Confirm the decisive marker in the isolated training terminal."})
   Hint.objects.update_or_create(challenge=c,order=1,defaults={"title":"Start with the manifest","text":"Read README.txt and list available evidence files.","penalty":8})
   Hint.objects.update_or_create(challenge=c,order=2,defaults={"title":"Correlate sources","text":"Compare the event log with the timeline. A record marked review is significant.","penalty":12})
   Hint.objects.update_or_create(challenge=c,order=3,defaults={"title":"Use the case marker","text":"The answer command expects the decisive case-* marker, not the final flag.","penalty":18})
  for key,title,desc in [("first-blood","First Verification","Complete your first scenario."),("five-down","Building Momentum","Complete five scenarios."),("operator","Range Operator","Complete fifteen scenarios.")]:Achievement.objects.update_or_create(key=key,defaults={"title":title,"description":desc})
  self.stdout.write(self.style.SUCCESS(f"Seeded {len(SCENARIOS)} scenarios."))
