from sqlalchemy.orm import Session
from ..models.pet import Pet
from ..schemas.pet import PetCreate

class PetRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_all(self, skip: int = 0, limit: int = 100):
        return self.db.query(Pet).offset(skip).limit(limit).all()

    def create(self, pet: PetCreate):
        db_pet = Pet(
            name=pet.name, 
            species=pet.species, 
            breed=pet.breed
        )
        self.db.add(db_pet)
        self.db.commit()
        self.db.refresh(db_pet)
        return db_pet
        
    def get_stats_by_species(self):
        """
        SELECT species, COUNT(*) FROM pets GROUP BY species
        """
        return self.db.query(
            Pet.species, 
            func.count(Pet.id).label("count")
        ).group_by(Pet.species).all()