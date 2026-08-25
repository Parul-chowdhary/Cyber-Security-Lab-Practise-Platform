#!/usr/bin/env sh
set -eu

python manage.py check
python -m pytest
