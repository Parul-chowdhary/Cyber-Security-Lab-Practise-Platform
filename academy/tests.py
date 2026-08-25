from django.contrib.auth.models import User
from django.test import TestCase
from django.urls import reverse
from .models import Category,Challenge,Completion,Hint,HintUse
class AcademyFlowTests(TestCase):
 def setUp(self):
  self.user=User.objects.create_user('alice','alice@example.com','StrongPass!234');self.category=Category.objects.create(name='SQL Injection',slug='sqli');self.challenge=Challenge.objects.create(category=self.category,title='Query Lab',slug='query-lab',summary='Safe simulation',objective='Capture flag',difficulty='beginner',points=100,flag='flag{correct}');self.hint=Hint.objects.create(challenge=self.challenge,text='Use parameters',penalty=10);self.client.login(username='alice',password='StrongPass!234')
 def test_dashboard_requires_login(self):self.client.logout();self.assertEqual(self.client.get(reverse('dashboard')).status_code,302)
 def test_wrong_flag_scores_nothing(self):self.client.post(reverse('challenge',args=[self.challenge.slug]),{'flag':'wrong'});self.assertFalse(Completion.objects.exists())
 def test_correct_flag_awards_points(self):self.client.post(reverse('challenge',args=[self.challenge.slug]),{'flag':'flag{correct}'});self.assertEqual(Completion.objects.get().awarded_points,100)
 def test_hint_reduces_score(self):self.client.post(reverse('reveal_hint',args=[self.hint.pk]));self.client.post(reverse('challenge',args=[self.challenge.slug]),{'flag':'flag{correct}'});self.assertEqual(Completion.objects.get().awarded_points,90)
 def test_cannot_stop_someone_elses_session(self):self.assertEqual(self.client.post(reverse('lab_stop',args=[999])).status_code,404)

class RegistrationFlowTests(TestCase):
 def test_registration_creates_profile_logs_in_and_redirects(self):
  response=self.client.post(reverse('register'),{'username':'newanalyst','email':'newanalyst@example.com','password1':'StrongPass!234','password2':'StrongPass!234'})
  self.assertRedirects(response,reverse('dashboard'))
  user=User.objects.get(username='newanalyst')
  self.assertTrue(hasattr(user,'profile'))
  self.assertEqual(int(self.client.session['_auth_user_id']),user.pk)

 def test_duplicate_username_error_is_visible(self):
  User.objects.create_user('taken','taken@example.com','StrongPass!234')
  response=self.client.post(reverse('register'),{'username':'taken','email':'other@example.com','password1':'StrongPass!234','password2':'StrongPass!234'})
  self.assertEqual(response.status_code,200)
  self.assertContains(response,'A user with that username already exists.')

 def test_duplicate_email_error_is_visible(self):
  User.objects.create_user('first','same@example.com','StrongPass!234')
  response=self.client.post(reverse('register'),{'username':'second','email':'same@example.com','password1':'StrongPass!234','password2':'StrongPass!234'})
  self.assertEqual(response.status_code,200)
  self.assertContains(response,'An account with this email already exists.')

 def test_password_mismatch_error_is_visible(self):
  response=self.client.post(reverse('register'),{'username':'mismatch','email':'mismatch@example.com','password1':'StrongPass!234','password2':'StrongPass!999'})
  self.assertEqual(response.status_code,200)
  self.assertContains(response,'The two password fields didn’t match.')
