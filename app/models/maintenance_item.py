from sqlalchemy import Column, Integer, String, ForeignKey, Numeric
from sqlalchemy.orm import relationship
from app.database import Base

class MaintenanceItem(Base):
    __tablename__ = "sysdesk_vehicle_maintenance_item"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, index=True, nullable=False)
    maintenance_id = Column(Integer, ForeignKey("sysdesk_vehicle_maintenance.id"))
    item_name = Column(String(200), nullable=False)
    part_cost = Column(Numeric(10, 2), default=0)
    labor_charge = Column(Numeric(10, 2), default=0)
    quantity = Column(Integer, default=1)

    maintenance = relationship("Maintenance", back_populates="items")
