// src/hooks/usePets.ts
import { useState, useEffect, useMemo } from 'react';
import type { Pet, PetFormData } from '../types';

const API_URL = 'http://localhost:8000/pets/';

export function usePets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // 1. Fetch Pets (GET)
  const fetchPets = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(API_URL);

      if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
      
      const data: Pet[] = await response.json();
      setPets(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error desconocido';
      setError(message);
      console.error("Error fetching pets:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPets();
  }, []);

  // 2. Add Pet (POST)
  const addPet = async (newPetData: PetFormData): Promise<boolean> => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPetData),
      });

      if (response.ok) {
        await fetchPets(); // Recargar la lista
        return true;
      }
      return false;
    } catch (err) {
      console.error("Error creating pet:", err);
      return false;
    }
  };

  // 3. Filter Logic (Búsqueda por nombre o especie)
  const filteredPets = useMemo(() => {
    if (!searchTerm) return pets;
    
    const lowerTerm = searchTerm.toLowerCase();
    return pets.filter(pet => 
      pet.name.toLowerCase().includes(lowerTerm) || 
      pet.species.toLowerCase().includes(lowerTerm)
    );
  }, [pets, searchTerm]);

  return {
    pets: filteredPets, // Devolvemos la lista ya filtrada
    allPets: pets,      // Devolvemos la lista completa (útil para el gráfico)
    loading,
    error,
    searchTerm,
    setSearchTerm,
    addPet
  };
}