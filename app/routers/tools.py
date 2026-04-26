from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.tools import (
    VehicleHistoryRequest, VehicleHistoryResponse,
    TotalSpendRequest, TotalSpendResponse,
    AuditLaborPartsRequest, AuditLaborPartsResponse
)
from app.services import fleet_service

router = APIRouter(prefix="/tools", tags=["Agent Tools"])

@router.post(
    "/get_vehicle_history",
    response_model=VehicleHistoryResponse,
    summary="Get Vehicle History",
    description="Retrieves the maintenance history logs for a specific vehicle by its license plate. Always required for identifying what happened to a vehicle."
)
def api_get_vehicle_history(request: VehicleHistoryRequest, db: Session = Depends(get_db)):
    """
    Provides a high-level narrative of a vehicle's maintenance history.
    """
    return fleet_service.get_vehicle_history(db, request.plate, request.customer_id)


@router.post(
    "/calculate_total_spend",
    response_model=TotalSpendResponse,
    summary="Calculate Total Spend",
    description="Calculates the total amount spent (parts and labor) on a specific vehicle over a given date range."
)
def api_calculate_total_spend(request: TotalSpendRequest, db: Session = Depends(get_db)):
    """
    Summarizes the financial cost of a vehicle's maintenance over a period.
    """
    return fleet_service.calculate_total_spend(db, request.plate, request.start_date, request.end_date, request.customer_id)


@router.post(
    "/audit_labor_vs_parts",
    response_model=AuditLaborPartsResponse,
    summary="Audit Labor vs Parts",
    description="Provides a granular breakdown of parts costs versus labor charges for a specific maintenance event."
)
def api_audit_labor_vs_parts(request: AuditLaborPartsRequest, db: Session = Depends(get_db)):
    """
    Audits the financial and technical layers of a specific maintenance record to ensure billing accuracy.
    """
    return fleet_service.audit_labor_vs_parts(db, request.maintenance_id, request.customer_id)
