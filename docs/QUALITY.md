# Code quality checks

Install the dependencies from `requirements.txt`, then run:

```sh
./scripts/run_quality_checks.sh
```

The command performs Django's system checks and the pytest suite. Pytest is
configured in `pytest.ini`; coverage settings are stored in `.coveragerc`.
