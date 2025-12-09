import { Search } from 'lucide-react';

interface Props {
  count: number;
  onSearch: (value: string) => void;
  value: string;
}

export const SearchBar = ({ count, onSearch, value }: Props) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
      <h2 className="text-xl font-semibold text-gray-700">Pacientes Activos <span className="bg-gray-200 px-2 py-0.5 rounded-full text-sm text-gray-600 ml-2">{count}</span></h2>
      <div className="relative w-full sm:w-auto">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        <input 
          type="text" 
          placeholder="Buscar paciente..." 
          value={value}
          onChange={(e) => onSearch(e.target.value)}
          className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all" 
        />
      </div>
    </div>
  );
};