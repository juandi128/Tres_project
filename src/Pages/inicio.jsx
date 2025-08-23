import React from 'react';
import { useAppContext } from '../Componentes/AppContext';

const InicioPage = () => {
  const { state } = useAppContext();
  
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-8 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold mb-4">¡Bienvenido a React Learning! 🚀</h2>
        <p className="text-lg mb-4">
          Esta aplicación demuestra los conceptos fundamentales de React de manera práctica e interactiva.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <h3 className="font-bold text-lg">📦 Props</h3>
            <p className="text-sm">Paso de datos entre componentes</p>
          </div>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <h3 className="font-bold text-lg">🔄 State</h3>
            <p className="text-sm">Manejo del estado del componente</p>
          </div>
          <div className="bg-white bg-opacity-20 p-4 rounded-lg">
            <h3 className="font-bold text-lg">🪝 Hooks</h3>
            <p className="text-sm">Funcionalidades avanzadas</p>
          </div>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-2xl font-semibold mb-4">Estado Global (Redux Pattern)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p><strong>Usuario:</strong> {state.user.name}</p>
            <p><strong>Email:</strong> {state.user.email}</p>
            <p><strong>Tareas:</strong> {state.tasks.length}</p>
          </div>
          <div>
            <p><strong>Contador Global:</strong> {state.counter}</p>
            <p><strong>Página Actual:</strong> {state.currentPage}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InicioPage;