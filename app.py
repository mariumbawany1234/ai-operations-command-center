"""Local ASGI entrypoint re-exporting the unified FastAPI app from api/index.py."""

import sys
from pathlib import Path

_API_DIR = str(Path(__file__).resolve().parent / "api")
if _API_DIR not in sys.path:
    sys.path.insert(0, _API_DIR)

from index import app  # noqa: E402

__all__ = ["app"]

if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)
