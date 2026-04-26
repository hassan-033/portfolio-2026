from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import date

# Get Vehicle History
class VehicleHistoryRequest(BaseModel):
    plate: str = Field(..., description="The license plate number of the vehicle.")
    customer_id: int = Field(..., description="The ID of the customer owning the vehicle.")

class MaintenanceLogSchema(BaseModel):
    maintenance_date: date
    complaint: Optional[str] = None
    workshop_observation: Optional[str] = None

class VehicleHistoryResponse(BaseModel):
    plate_number: str
    model: Optional[str] = None
    chassis_number: Optional[str] = None
    maintenance_logs: List[MaintenanceLogSchema]

# Calculate Total Spend
class TotalSpendRequest(BaseModel):
    plate: str = Field(..., description="The license plate number of the vehicle.")
    start_date: date = Field(..., description="The start date for the spend calculation in YYYY-MM-DD format.")
    end_date: date = Field(..., description="The end date for the spend calculation in YYYY-MM-DD format.")
    customer_id: int = Field(..., description="The ID of the customer owning the vehicle.")

class TotalSpendResponse(BaseModel):
    plate_number: str
    start_date: date
    end_date: date
    total_parts_cost: float
    total_labor_charge: float
    total_spend: float

# Audit Labor vs Parts
class AuditLaborPartsRequest(BaseModel):
    maintenance_id: int = Field(..., description="The ID of the maintenance record to audit.")
    customer_id: int = Field(..., description="The ID of the customer who owns the maintenance record.")

class AuditItemSchema(BaseModel):
    item_name: str
    part_cost: float
    labor_charge: float
    quantity: int
    item_total: float

class AuditLaborPartsResponse(BaseModel):
    maintenance_id: int
    items: List[AuditItemSchema]
    total_parts: float
    total_labor: float
    labor_to_parts_ratio: float
