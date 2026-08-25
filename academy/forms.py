from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User
from .models import Note,UserProfile
class RegisterForm(UserCreationForm):
 email=forms.EmailField(required=True)
 class Meta:model=User;fields=('username','email','password1','password2')
 def clean_email(self):
  email=self.cleaned_data['email'].strip().lower()
  if User.objects.filter(email__iexact=email).exists():raise forms.ValidationError('An account with this email already exists.')
  return email
class FlagForm(forms.Form):flag=forms.CharField(max_length=255,widget=forms.TextInput(attrs={'autocomplete':'off','spellcheck':'false'}))
class NoteForm(forms.ModelForm):
 class Meta:model=Note;fields=('body',);widgets={'body':forms.Textarea(attrs={'rows':8,'placeholder':'Capture observations, hypotheses, and evidence…'})}
class ProfileForm(forms.ModelForm):
 class Meta:model=UserProfile;fields=('display_name','bio','timezone','preferred_difficulty','daily_goal_minutes','public_profile')
