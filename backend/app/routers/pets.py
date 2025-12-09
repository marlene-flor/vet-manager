from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from ..core.database import get_db
from ..schemas.pet import PetCreate, PetResponse
from ..services.pet_service import PetService

router = APIRouter(prefix="/pets", tags=["Pets"])

@router.post("/", response_model=PetResponse)
def create_pet(pet: PetCreate, db: Session = Depends(get_db)):
    service = PetService(db)
    return service.create_pet(pet)

@router.get("/", response_model=List[PetResponse])
def read_pets(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    service = PetService(db)
    return service.get_pets(skip, limit)

@router.get("/stats")
def get_pet_stats(db: Session = Depends(get_db)):
    service = PetService(db)
    return service.get_stats()