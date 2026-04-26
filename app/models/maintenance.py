from sqlalchemy import Column, Integer, String, Date, ForeignKey, Text
from sqlalchemy.orm import relationship
from app.database import Base

class Maintenance(Base):
    __tablename__ = "sysdesk_vehicle_maintenance"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, index=True, nullable=False)
    vehicle_id = Column(Integer, ForeignKey("sysdesk_vehicle.id"))
    maintenance_date = Column(Date, nullable=False)
    complaint = Column(Text)
    workshop_observation = Column(Text)

    vehicle = relationship("Vehicle", back_populates="maintenances")
    items = relationship("MaintenanceItem", back_populates="maintenance")
