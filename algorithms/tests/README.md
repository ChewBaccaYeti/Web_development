# Algorithm Tests

Tests for JavaScript and Python implementations. Add test files here as
algorithms are verified.

## Running tests

### JavaScript (Jest)

```bash
# All JavaScript algorithm tests
npm run algo:test

# A specific file
npx jest algorithms/tests/js/sorting.test.js

# Watch mode
npx jest algorithms/tests/js --watch
```

### Python (pytest)

```bash
# Install pytest once (in .venv or globally)
python3 -m pip install pytest

# All Python algorithm tests
npm run algo:pytest
# Or run directly:
pytest algorithms/tests/python -v

# A specific file
pytest algorithms/tests/python/test_sorting.py -v

# One test
pytest algorithms/tests/python/test_sorting.py::test_sort -v
```

## Structure

```
algorithms/tests/
├── js/        # Jest tests for JavaScript implementations (.test.js)
└── python/    # pytest tests for Python implementations (test_*.py)
```

## Adding tests

**JavaScript** — create a `*.test.js` file and require modules with
`require('../../<dir>/<file>')`.

**Python** — create a `test_*.py` file. `conftest.py` already adds `algorithms/`
to `sys.path`; import with `from sorting.bubble import bubble_sort`.

Every algorithm should cover at least:

-   Empty input
-   A single element
-   Already sorted input
-   Reverse order
-   Duplicates
-   Random input
