import { Dog, Cat, Activity } from 'lucide-react';
import type { Pet } from '../types';

interface Props {
  pet: Pet;
}

export const PetCard = ({ pet }: Props) => {
  const isCat = pet.species.toLowerCase().includes('gato');

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-between items-start">
        <div className={`p-3 rounded-full ${isCat ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'}`}>
          {isCat ? <Cat size={24} /> : <Dog size={24} />}
        </div>
        <span className={`px-2 py-1 rounded text-xs font-semibold ${pet.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {pet.is_active ? 'Activo' : 'Inactivo'}
        </span>
      </div>
      
      <h3 className="mt-4 text-lg font-bold text-gray-900">{pet.name}</h3>
      <p className="text-gray-500 text-sm capitalize">{pet.species} • {pet.breed || 'Mestizo'}</p>
      
      <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
        <button className="text-sm text-blue-600 font-medium hover:underline">Ver Historial</button>
        <Activity size={18} className="text-gray-300 hover:text-blue-500 cursor-pointer" />
      </div>
    </div>
  );
};