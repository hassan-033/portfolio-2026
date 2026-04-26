from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import relationship
from app.database import Base

class Vehicle(Base):
    __tablename__ = "sysdesk_vehicle"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, index=True, nullable=False)
    plate_number = Column(String(50), index=True, nullable=False)
    chassis_number = Column(String(100))
    model = Column(String(100))

    maintenances = relationship("Maintenance", back_populates="vehicle")
