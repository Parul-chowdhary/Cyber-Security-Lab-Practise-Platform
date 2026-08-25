# Registration Fix Notes

This build fixes the account-creation loop reported in the previous archive.

## Root causes fixed

1. The `academy` app had models but no `0001_initial.py` migration in the distributed ZIP.
2. Registration validation errors were not rendered, so duplicate usernames/emails and password validation failures looked like a page loop.
3. Account/profile/audit creation was not atomic, so a failure after creating the Django user could leave a partial account.

## What changed

- Added `academy/migrations/0001_initial.py` for the complete academy schema.
- Wrapped signup persistence in `transaction.atomic()`.
- Login and dashboard redirect happen only after persistence succeeds.
- Added visible field and non-field validation messages to registration and login forms.
- Added registration regression tests for successful redirect, duplicate username, duplicate email, and password mismatch.
- Updated setup instructions so `python manage.py migrate` is sufficient.

## Upgrade command

After extracting this ZIP over a clean folder and activating the virtual environment:

```bash
python manage.py migrate
python manage.py seed_academy
python manage.py runserver
```

If your earlier attempt already created the username, sign in with it after migration rather than registering it again.
