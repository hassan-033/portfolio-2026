from sqlalchemy.orm import Session
from fastapi import HTTPException
from datetime import date
from typing import Optional

from app.models.vehicle import Vehicle
from app.models.maintenance import Maintenance
from app.models.maintenance_item import MaintenanceItem
from app.schemas.tools import (
    VehicleHistoryResponse,
    MaintenanceLogSchema,
    TotalSpendResponse,
    AuditLaborPartsResponse,
    AuditItemSchema
)

def get_vehicle_history(db: Session, plate: str, customer_id: int) -> VehicleHistoryResponse:
    vehicle = db.query(Vehicle).filter(
        Vehicle.plate_number == plate,
        Vehicle.customer_id == customer_id
    ).first()

    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found for this customer.")

    maintenances = db.query(Maintenance).filter(
        Maintenance.vehicle_id == vehicle.id,
        Maintenance.customer_id == customer_id
    ).order_by(Maintenance.maintenance_date.desc()).all()

    logs = [
        MaintenanceLogSchema(
            maintenance_date=m.maintenance_date,
            complaint=m.complaint,
            workshop_observation=m.workshop_observation
        ) for m in maintenances
    ]

    return VehicleHistoryResponse(
        plate_number=vehicle.plate_number,
        model=vehicle.model,
        chassis_number=vehicle.chassis_number,
        maintenance_logs=logs
    )

def calculate_total_spend(db: Session, plate: str, start_date: date, end_date: date, customer_id: int) -> TotalSpendResponse:
    vehicle = db.query(Vehicle).filter(
        Vehicle.plate_number == plate,
        Vehicle.customer_id == customer_id
    ).first()

    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found for this customer.")

    maintenances = db.query(Maintenance).filter(
        Maintenance.vehicle_id == vehicle.id,
        Maintenance.customer_id == customer_id,
        Maintenance.maintenance_date >= start_date,
        Maintenance.maintenance_date <= end_date
    ).all()

    maintenance_ids = [m.id for m in maintenances]

    if not maintenance_ids:
        return TotalSpendResponse(
            plate_number=plate,
            start_date=start_date,
            end_date=end_date,
            total_parts_cost=0.0,
            total_labor_charge=0.0,
            total_spend=0.0
        )

    items = db.query(MaintenanceItem).filter(
        MaintenanceItem.maintenance_id.in_(maintenance_ids),
        MaintenanceItem.customer_id == customer_id
    ).all()

    total_parts = sum(float(item.part_cost) * item.quantity for item in items)
    total_labor = sum(float(item.labor_charge) for item in items)  # Assuming labor charge is per line, not per quantity

    return TotalSpendResponse(
        plate_number=plate,
        start_date=start_date,
        end_date=end_date,
        total_parts_cost=total_parts,
        total_labor_charge=total_labor,
        total_spend=total_parts + total_labor
    )

def audit_labor_vs_parts(db: Session, maintenance_id: int, customer_id: int) -> AuditLaborPartsResponse:
    maintenance = db.query(Maintenance).filter(
        Maintenance.id == maintenance_id,
        Maintenance.customer_id == customer_id
    ).first()

    if not maintenance:
        raise HTTPException(status_code=404, detail="Maintenance record not found for this customer.")

    items = db.query(MaintenanceItem).filter(
        MaintenanceItem.maintenance_id == maintenance_id,
        MaintenanceItem.customer_id == customer_id
    ).all()

    audit_items = []
    total_parts = 0.0
    total_labor = 0.0

    for item in items:
        part_cost = float(item.part_cost)
        labor_charge = float(item.labor_charge)
        item_total = (part_cost * item.quantity) + labor_charge

        audit_items.append(
            AuditItemSchema(
                item_name=item.item_name,
                part_cost=part_cost,
                labor_charge=labor_charge,
                quantity=item.quantity,
                item_total=item_total
            )
        )

        total_parts += part_cost * item.quantity
        total_labor += labor_charge

    ratio = 0.0
    if total_parts > 0:
        ratio = total_labor / total_parts

    return AuditLaborPartsResponse(
        maintenance_id=maintenance_id,
        items=audit_items,
        total_parts=total_parts,
        total_labor=total_labor,
        labor_to_parts_ratio=ratio
    )
