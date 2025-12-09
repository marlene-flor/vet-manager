import { useState } from 'react';
import { type PetFormData } from '../types';

interface Props {
  onSubmit: (data: PetFormData) => void;
}

export const PetForm = ({ onSubmit }: Props) => {
  const [formData, setFormData] = useState<PetFormData>({ name: '', species: 'perro', breed: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Limpiar form tras envío
    setFormData({ name: '', species: 'perro', breed: '' });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 mb-8 animate-fade-in">
      <h2 className="text-lg font-semibold mb-4 text-gray-800">Registrar Nuevo Paciente</h2>
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
          <input 
            type="text" required
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            placeholder="Ej: Firulais"
          />
        </div>
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">Especie</label>
          <select 
            className="w-full border border-gray-300 rounded-lg p-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.species}
            onChange={e => setFormData({...formData, species: e.target.value})}
          >
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
            <option value="ave">Ave</option>
            <option value="dragon">Dragón (Prueba Error)</option>
          </select>
        </div>
        <div className="flex-1 w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">Raza</label>
          <input 
            type="text" 
            className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
            value={formData.breed}
            onChange={e => setFormData({...formData, breed: e.target.value})}
            placeholder="Opcional"
          />
        </div>
        <button type="submit" className="w-full md:w-auto bg-green-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors shadow-sm">
          Guardar
        </button>
      </form>
    </div>
  );
};