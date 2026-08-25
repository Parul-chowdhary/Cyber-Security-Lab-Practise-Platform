from functools import lru_cache
from importlib import import_module
@lru_cache(maxsize=256)
def get_scenario(key):
 if not key:return None
 name=key.replace('-','_')
 if not name.replace('_','').isalnum():return None
 try:module=import_module(f'academy.labs.scenarios.{name}')
 except ModuleNotFoundError:return None
 return getattr(module,'Scenario',None)()
