"""Smoke tests for core NullByte Cyber Academy web flows."""

import pytest
from django.contrib.auth.models import User
from django.urls import reverse

from academy.models import Category, Challenge, Completion


@pytest.mark.django_db
def test_home_page_responds(client):
    """The public landing page should be reachable."""
    response = client.get("/")
    assert response.status_code in {200, 302}


@pytest.mark.django_db
def test_authenticated_dashboard_is_reachable(client):
    """A logged-in learner can reach the dashboard route."""
    user = User.objects.create_user(
        username="coverage-user",
        email="coverage@example.com",
        password="StrongPass!234",
    )
    client.force_login(user)
    response = client.get(reverse("dashboard"))
    assert response.status_code == 200


@pytest.mark.django_db
def test_correct_flag_creates_completion(client):
    """Submitting a valid lab flag records completion and points."""
    user = User.objects.create_user(
        username="flag-user",
        email="flag@example.com",
        password="StrongPass!234",
    )
    category = Category.objects.create(name="Coverage", slug="coverage")
    challenge = Challenge.objects.create(
        category=category,
        title="Coverage Lab",
        slug="coverage-lab",
        summary="Smoke-test challenge",
        objective="Submit the expected flag",
        difficulty="beginner",
        points=100,
        flag="flag{coverage_ok}",
    )
    client.force_login(user)
    response = client.post(
        reverse("challenge", args=[challenge.slug]),
        {"flag": "flag{coverage_ok}"},
    )
    assert response.status_code in {200, 302}
    assert Completion.objects.filter(user=user, challenge=challenge).exists()
