import { Stethoscope, Plus } from 'lucide-react';

interface Props {
  onOpenForm: () => void;
  isFormOpen: boolean;
}

export const Header = ({ onOpenForm, isFormOpen }: Props) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-blue-600">
          <Stethoscope size={32} />
          <h1 className="text-2xl font-bold tracking-tight">VetManager Pro</h1>
        </div>
        <button 
          onClick={onOpenForm}
          className={`${
            isFormOpen ? 'bg-gray-500' : 'bg-blue-600 hover:bg-blue-700'
          } text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-md`}
        >
          <Plus size={20} className={isFormOpen ? 'rotate-45 transition-transform' : 'transition-transform'} /> 
          {isFormOpen ? 'Cerrar' : 'Nuevo Paciente'}
        </button>
      </div>
    </header>
  );
};