# Contributing to NullByte Cyber Academy

## Branch workflow

1. Create a focused branch from `main`, for example `feature/lab-search` or `fix/session-timeout`.
2. Make one logical change at a time and add or update tests.
3. Run `python manage.py check` and `pytest` before requesting review.
4. Open a pull request that explains the problem, the solution, and how it was tested.
5. Merge approved work with a non-fast-forward merge so repository history preserves the reviewed change boundary.

## Commit messages

Use descriptive messages such as `test: add dashboard access coverage` or
`fix: prevent theme changes during active labs`. Avoid generic messages such
as `update`, `changes`, or `final`.
