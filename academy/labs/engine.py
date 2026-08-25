from dataclasses import dataclass,field
@dataclass
class CommandResult:ok:bool;output:str;state_patch:dict=field(default_factory=dict);event:str='terminal.command'
class SafeTerminal:
 def __init__(self,scenario,state):self.scenario=scenario;self.state=dict(state or {})
 def execute(self,raw):
  raw=(raw or '').strip()
  if not raw:return CommandResult(True,'')
  parts=raw.split();cmd,args=parts[0].lower(),parts[1:]
  handlers={'help':self.help,'clear':self.clear,'pwd':self.pwd,'ls':self.ls,'cat':self.cat,'head':self.head,'tail':self.tail,'grep':self.grep,'status':self.status,'inspect':self.inspect,'evidence':self.evidence,'answer':self.answer,'whoami':self.whoami,'history':self.history}
  return handlers[cmd](args) if cmd in handlers else CommandResult(False,f"{cmd}: command unavailable in this isolated simulator. Type 'help'.")
 def help(self,args):return CommandResult(True,'Available: help, clear, pwd, ls, cat, head, tail, grep, status, inspect, evidence, answer, whoami, history')
 def clear(self,args):return CommandResult(True,'',{'clear':True})
 def pwd(self,args):return CommandResult(True,'/workspace')
 def ls(self,args):return CommandResult(True,'\n'.join(sorted(self.scenario.files())))
 def cat(self,args):
  if not args:return CommandResult(False,'usage: cat <training-file>')
  name=args[0].lstrip('./');files=self.scenario.files();return CommandResult(True,files[name]) if name in files else CommandResult(False,f'cat: {name}: no such training file')
 def head(self,args):
  x=self.cat(args);return CommandResult(x.ok,'\n'.join(x.output.splitlines()[:10]) if x.ok else x.output)
 def tail(self,args):
  x=self.cat(args);return CommandResult(x.ok,'\n'.join(x.output.splitlines()[-10:]) if x.ok else x.output)
 def grep(self,args):
  if len(args)<2:return CommandResult(False,'usage: grep <text> <training-file>')
  x=self.cat(args[1:]);m=[l for l in x.output.splitlines() if args[0].lower() in l.lower()] if x.ok else [];return CommandResult(x.ok,'\n'.join(m) if m else ('No matches' if x.ok else x.output))
 def status(self,args):return CommandResult(True,self.scenario.status_text(self.state))
 def inspect(self,args):return CommandResult(True,self.scenario.inspect(' '.join(args),self.state))
 def evidence(self,args):return CommandResult(True,self.scenario.evidence_text())
 def answer(self,args):
  ok,msg,patch=self.scenario.evaluate_answer(' '.join(args),self.state);return CommandResult(ok,msg,patch,'terminal.answer')
 def whoami(self,args):return CommandResult(True,'analyst@nullbyte-range')
 def history(self,args):return CommandResult(True,'\n'.join(f'{i+1:>3}  {x}' for i,x in enumerate(self.state.get('history',[])[-25:])))
