from sqlalchemy.orm import Session
from fastapi import HTTPException
from ..repositories.pet_repository import PetRepository
from ..schemas.pet import PetCreate

class PetService:
    def __init__(self, db: Session):
        self.repository = PetRepository(db)

    def create_pet(self, pet_data: PetCreate):
        # 1. Normalización
        pet_data.species = pet_data.species.lower().strip()
        
        # 2. Regla de Negocio
        if pet_data.species == "dragon":
            raise HTTPException(status_code=400, detail="We do not accept mythical creatures yet 🐉")
            
        return self.repository.create(pet_data)

    def get_pets(self, skip: int, limit: int):
        return self.repository.get_all(skip, limit)

    def get_stats(self):
        # Obtenemos los datos crudos de la DB: [('perro', 5), ('gato', 3)]
        raw_stats = self.repository.get_stats_by_species()
        return [{"name": s[0].capitalize(), "value": s[1]} for s in raw_stats]