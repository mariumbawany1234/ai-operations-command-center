import asyncio
import os
import sys
from pathlib import Path

# Ensure sibling modules in api/ resolve regardless of working directory.
_API_DIR = str(Path(__file__).resolve().parent)
if _API_DIR not in sys.path:
    sys.path.insert(0, _API_DIR)

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from demo import router as demo_router
from execution_state import build_execution_status, start_execution_state
from guards import DailyCap, RateLimiter, client_ip, env_int
from report_generator import REPORTS_DIR
from schemas import AnalysisRequest, AnalysisResponse
from services import AnalysisError, AnalysisTimeout, run_business_analysis

load_dotenv()

ALLOWED_ORIGINS = [
    o.strip()
    for o in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000",
    ).split(",")
    if o.strip()
]

ALLOWED_ORIGIN_REGEX = os.getenv("ALLOWED_ORIGIN_REGEX") or None
RATE_LIMIT_PER_HOUR = env_int("RATE_LIMIT_PER_HOUR", 5)
DAILY_LIMIT = env_int("DAILY_LIMIT", 100)
MAX_CONCURRENT = env_int("MAX_CONCURRENT", 1)
DEMO_MODE = os.getenv("DEMO_MODE", "true").lower() == "true"

rate_limiter = RateLimiter(RATE_LIMIT_PER_HOUR, 3600)
daily_cap = DailyCap(DAILY_LIMIT)
slots = asyncio.Semaphore(MAX_CONCURRENT)

app = FastAPI(
    title="AI Operations Command Center",
    description="Multi-Agent Business Intelligence Platform",
    version="1.0",
)

REPORTS_DIR.mkdir(parents=True, exist_ok=True)
app.mount("/reports", StaticFiles(directory=REPORTS_DIR), name="reports")
app.mount("/api/reports", StaticFiles(directory=REPORTS_DIR), name="api-reports")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_origin_regex=ALLOWED_ORIGIN_REGEX,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

core_router = APIRouter()


@core_router.get("/")
def home():
    return {"status": "AI Operations Command Center API Running"}


@core_router.get("/health")
def health():
    return {
        "status": "ok",
        "service": "ai-operations-command-center-api",
        "version": "0.1.0",
        "demo_mode": DEMO_MODE,
    }


@core_router.post("/analyze", response_model=AnalysisResponse)
async def analyze(request: AnalysisRequest, http_request: Request):
    ip = client_ip(
        http_request.headers.get("x-forwarded-for"),
        http_request.client.host if http_request.client else None,
    )

    if slots.locked():
        raise HTTPException(
            status_code=503,
            detail=(
                "The analyst team is busy with another request. "
                "Please try again in a minute."
            ),
            headers={"Retry-After": "30"},
        )

    allowed, retry_after = rate_limiter.check(ip)
    if not allowed:
        raise HTTPException(
            status_code=429,
            detail=(
                f"Rate limit reached ({RATE_LIMIT_PER_HOUR} analyses "
                "per hour). Please try again later."
            ),
            headers={"Retry-After": str(retry_after)},
        )

    if not daily_cap.try_consume():
        raise HTTPException(
            status_code=429,
            detail=(
                "The daily demo limit has been reached. "
                "Please try again tomorrow."
            ),
            headers={"Retry-After": "3600"},
        )

    async with slots:
        try:
            return await run_business_analysis(
                request.company_name,
                request.objective,
            )
        except AnalysisTimeout:
            raise HTTPException(
                status_code=504,
                detail="The analysis took too long. Please try again.",
            )
        except AnalysisError:
            raise HTTPException(
                status_code=502,
                detail=(
                    "The AI agents could not complete the analysis. "
                    "Please try again."
                ),
            )


@core_router.get("/execution/status")
def execution_status(request: Request, started_at: float | None = None):
    raw_cookie = request.cookies.get("exec_started_at")
    parsed_started_at = started_at
    if parsed_started_at is None and raw_cookie:
        try:
            parsed_started_at = float(raw_cookie)
        except ValueError:
            parsed_started_at = None
    return build_execution_status(parsed_started_at)


@core_router.post("/execution/start")
def start_execution(response: Response):
    state = start_execution_state()
    response.set_cookie(
        key="exec_started_at",
        value=str(state["started_at"]),
        max_age=3600,
        httponly=False,
        samesite="lax",
        path="/",
    )
    return {
        "message": "Execution started",
        **state,
    }


# Expose core endpoints at root (local uvicorn) and under /api (Vercel rewrite).
app.include_router(core_router)
app.include_router(core_router, prefix="/api")
app.include_router(demo_router, prefix="/api")
