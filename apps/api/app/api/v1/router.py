from fastapi import APIRouter

from app.api.v1 import demo

router = APIRouter()
router.include_router(demo.router)
