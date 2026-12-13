"""Pytest config. Adds algorithms/ to the Python import path."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent.parent))
