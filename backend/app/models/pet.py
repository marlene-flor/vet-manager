from sqlalchemy import Column, Integer, String, Boolean
from ..core.database import Base

class Pet(Base):
    __tablename__ = "pets"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    species = Column(String)
    breed = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    # Aquí irían las relaciones con Owner...