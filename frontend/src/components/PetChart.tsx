// src/components/PetChart.tsx
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Props } from '../types';

// Colores bonitos para el gráfico
const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

export function PetChart({ data }: Props) {
  
  // Si no hay datos, no pintamos nada para evitar errores
  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">Distribución por Especie</h3>
      
      {/* IMPORTANTE: Este div necesita altura fija (h-64 o h-[300px]) */}
      <div className="w-full h-[300px]"> 
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60} // Hace que parezca un "Donut"
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}