# NullByte Range 2.0

Local-first Django cybersecurity practice platform with 120 synthetic defensive scenarios across 10 domains. No API key is required.

## Run locally

```bash
python -m venv .venv
# Windows: .venv\Scripts\activate
pip install -r requirements.txt

# JavaScript dependency metadata is lockfile-backed as well:
npm ci
python manage.py migrate
python manage.py seed_academy
python manage.py createsuperuser
python manage.py runserver
```

Open `http://127.0.0.1:8000`.

### Updating from the earlier 2.0 ZIP

The earlier archive accidentally omitted the academy's initial migration. This build includes it. After replacing the old project files, run:

```bash
python manage.py migrate
python manage.py seed_academy
```

If a username was created during the earlier broken registration attempt, **do not recreate it**. After running the migration, use **Sign in** with that username/password. If registration validation fails, this build now displays the exact username, email, or password error directly on the form. The default lab terminal is a deterministic safe simulator: it never calls a host shell and never sends network traffic.

## Major features

Accounts, profiles, 120 labs, 10 domains, learning paths, local session lifecycle, heartbeat and event stream, synthetic evidence files, safe terminal commands, flags, hints with penalties, notes, bookmarks, attempts, completions, scoring, leaderboard, notifications, audit logs, admin tooling, responsive dark/light UI, animations, and Docker-ready deployment configuration.

## Safety

All included addresses, actors, logs, policies, and artifacts are synthetic. Commands such as curl, ssh, scanners, package managers, and arbitrary shell execution are not available in the simulator.
