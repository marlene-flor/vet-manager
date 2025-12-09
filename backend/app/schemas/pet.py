from pydantic import BaseModel
from typing import Optional

class PetBase(BaseModel):
    name: str
    species: str
    breed: Optional[str] = None

class PetCreate(PetBase):
    pass

class PetResponse(PetBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True