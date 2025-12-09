// src/App.tsx
import { useState, useMemo } from 'react';
import { Dog, AlertCircle } from 'lucide-react';
import { usePets } from './hooks/usePets';
import type { PetFormData, StatData } from './types'; // Importamos tus tipos

// Componentes
import { Header } from './components/Header';
import { PetForm } from './components/PetForm';
import { SearchBar } from './components/SearchBar';
import { PetCard } from './components/PetCard';
import { PetChart } from './components/PetChart';

function App() {
  // Usamos el hook (extraemos allPets para el gráfico y pets para la lista)
  const { pets, allPets, loading, error, searchTerm, setSearchTerm, addPet } = usePets();
  const [showForm, setShowForm] = useState(false);

  // --- Lógica de Transformación para el Gráfico ---
  // Convertimos Pet[] -> StatData[] contando especies
  const chartData: StatData[] = useMemo(() => {
    const speciesCount: Record<string, number> = {};
    
    allPets.forEach(pet => {
      // Normalizamos: "Perro", "perro" -> "Perro"
      const species = pet.species.charAt(0).toUpperCase() + pet.species.slice(1).toLowerCase();
      speciesCount[species] = (speciesCount[species] || 0) + 1;
    });

    return Object.entries(speciesCount).map(([name, value]) => ({
      name,
      value
    }));
  }, [allPets]); 
  // -----------------------------------------------

  const handleCreatePet = async (data: PetFormData) => {
    const success = await addPet(data);
    if (success) setShowForm(false);
    else alert("Error al guardar la mascota");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      
      <Header onOpenForm={() => setShowForm(!showForm)} isFormOpen={showForm} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Manejo de Errores */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-lg flex items-center">
            <AlertCircle className="mr-2" /> {error}
          </div>
        )}

        {/* Gráfico: Solo si hay datos y pasándole la data transformada */}
        {!loading && !error && allPets.length > 0 && (
          <div className="mb-8">
            <PetChart data={chartData} /> {/* Aquí usamos la prop 'data' de tu tipo Props */}
          </div>
        )}

        {showForm && <PetForm onSubmit={handleCreatePet} />}

        <SearchBar count={pets.length} onSearch={setSearchTerm} value={searchTerm} />

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        )}
        
        {!loading && !error && pets.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300 mt-8">
            <Dog size={48} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500">
              {searchTerm ? "No hay coincidencias." : "No hay mascotas registradas."}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;