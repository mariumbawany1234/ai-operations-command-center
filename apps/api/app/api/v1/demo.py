from fastapi import APIRouter

from app.demo.northline import (
    build_analytics,
    build_approvals,
    build_monitoring,
    build_overview,
)
from app.schemas.demo import (
    AnalyticsResponse,
    ApprovalsResponse,
    MonitoringResponse,
    OverviewResponse,
)

router = APIRouter(prefix="/demo", tags=["demo"])


@router.get("/overview", response_model=OverviewResponse)
def overview() -> OverviewResponse:
    return OverviewResponse.model_validate(build_overview())


@router.get("/monitoring", response_model=MonitoringResponse)
def monitoring() -> MonitoringResponse:
    return MonitoringResponse.model_validate(build_monitoring())


@router.get("/analytics", response_model=AnalyticsResponse)
def analytics() -> AnalyticsResponse:
    return AnalyticsResponse.model_validate(build_analytics())


@router.get("/approvals", response_model=ApprovalsResponse)
def approvals() -> ApprovalsResponse:
    return ApprovalsResponse.model_validate(build_approvals())
