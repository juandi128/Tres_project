import React, { useState, useRef, useEffect } from 'react';

const VirtualDOMPage = () => {
  const [items, setItems] = useState([
    { id: 1, text: 'Elemento 1', color: 'bg-red-100' },
    { id: 2, text: 'Elemento 2', color: 'bg-blue-100' },
    { id: 3, text: 'Elemento 3', color: 'bg-green-100' }
  ]);
  const [updates, setUpdates] = useState(0);
  const [renderTime, setRenderTime] = useState(0);
  const [showComparison, setShowComparison] = useState(false);
  const renderStartTime = useRef(null);

  useEffect(() => {
    renderStartTime.current = performance.now();
  });

  useEffect(() => {
    if (renderStartTime.current) {
      const endTime = performance.now();
      setRenderTime(endTime - renderStartTime.current);
    }
  });

  const addItem = () => {
    const colors = ['bg-red-100', 'bg-blue-100', 'bg-green-100', 'bg-yellow-100', 'bg-purple-100', 'bg-pink-100'];
    const newItem = {
      id: Date.now(),
      text: `Elemento ${items.length + 1}`,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setItems([...items, newItem]);
    setUpdates(prev => prev + 1);
  };

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
    setUpdates(prev => prev + 1);
  };

  const shuffleItems = () => {
    const shuffled = [...items].sort(() => Math.random() - 0.5);
    setItems(shuffled);
    setUpdates(prev => prev + 1);
  };

  const updateItemText = (id, newText) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, text: newText } : item
    ));
    setUpdates(prev => prev + 1);
  };

  const updateItemColor = (id) => {
    const colors = ['bg-red-100', 'bg-blue-100', 'bg-green-100', 'bg-yellow-100', 'bg-purple-100', 'bg-pink-100'];
    const newColor = colors[Math.floor(Math.random() * colors.length)];
    setItems(items.map(item => 
      item.id === id ? { ...item, color: newColor } : item
    ));
    setUpdates(prev => prev + 1);
  };

  // Simulación de DOM tradicional (ineficiente)
  const DOMSimulation = ({ title, items, inefficient = false }) => (
    <div className="bg-white p-4 rounded-lg border">
      <h4 className="font-semibold mb-3 flex items-center gap-2">
        {inefficient ? '🐌' : '⚡'} {title}
        <span className={`px-2 py-1 text-xs rounded ${
          inefficient ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
        }`}>
          {inefficient ? 'Lento' : 'Optimizado'}
        </span>
      </h4>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div 
            key={inefficient ? `${item.id}-${index}` : item.id} 
            className={`p-2 rounded ${item.color} transition-all duration-300 ${
              inefficient ? 'animate-pulse' : ''
            }`}
          >
            <span className="text-sm font-medium">{item.text}</span>
            <div className="text-xs text-gray-500 mt-1">
              ID: {item.id} | Renderizado: {inefficient ? 'Completo' : 'Diff'}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-xs text-gray-500">
        {inefficient ? 
          '❌ Re-renderiza todos los elementos en cada cambio' : 
          '✅ Solo actualiza elementos que cambiaron'
        }
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="bg-cyan-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-cyan-800 mb-4">🌐 Virtual DOM</h2>
        <p className="text-gray-700 mb-4">
          El Virtual DOM es una representación en memoria del DOM real. React lo usa para optimizar 
          las actualizaciones y hacer que las aplicaciones sean más rápidas mediante un algoritmo de diffing.
        </p>
        
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white p-4 rounded-lg border-l-4 border-cyan-400">
            <h3 className="font-semibold text-cyan-700">🐌 DOM Real</h3>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• Lento para actualizaciones masivas</li>
              <li>• Manipulación directa costosa</li>
              <li>• Re-renderiza elementos innecesarios</li>
              <li>• Provoca reflow y repaint</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
            <h3 className="font-semibold text-green-700">⚡ Virtual DOM</h3>
            <ul className="text-sm text-gray-600 mt-2 space-y-1">
              <li>• Rápido y eficiente en memoria</li>
              <li>• Algoritmo de diffing inteligente</li>
              <li>• Solo actualiza lo que cambió</li>
              <li>• Batching de actualizaciones</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Estadísticas de rendimiento */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Estadísticas de Rendimiento</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600">{items.length}</div>
            <div className="text-sm text-gray-600">Elementos</div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600">{updates}</div>
            <div className="text-sm text-gray-600">Actualizaciones</div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600">{renderTime.toFixed(2)}ms</div>
            <div className="text-sm text-gray-600">Tiempo de Render</div>
          </div>
          <div className="bg-orange-50 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-orange-600">{updates > 0 ? (renderTime / updates).toFixed(2) : '0.00'}ms</div>
            <div className="text-sm text-gray-600">Promedio por Update</div>
          </div>
        </div>
      </div>

      {/* Controles interactivos */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🎮 Controles Interactivos</h3>
        <div className="flex flex-wrap gap-3 mb-4">
          <button 
            onClick={addItem}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
          >
            ➕ Agregar Elemento
          </button>
          <button 
            onClick={shuffleItems}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition-colors"
          >
            🔀 Mezclar
          </button>
          <button 
            onClick={() => setShowComparison(!showComparison)}
            className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded transition-colors"
          >
            {showComparison ? '🙈 Ocultar' : '👁️ Mostrar'} Comparación
          </button>
          <button 
            onClick={() => setItems([])}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
          >
            🗑️ Limpiar Todo
          </button>
        </div>
      </div>

      {/* Demostración de elementos actuales */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Elementos Actuales (Virtual DOM Optimizado)</h3>
        {items.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <div className="text-6xl mb-4">📦</div>
            <p>No hay elementos. ¡Agrega algunos para empezar!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className={`p-4 rounded-lg ${item.color} border border-gray-200 transition-all duration-300`}>
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => updateItemText(item.id, e.target.value)}
                    className="bg-transparent border-none outline-none font-medium flex-1"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateItemColor(item.id)}
                      className="bg-white bg-opacity-70 hover:bg-opacity-100 px-3 py-1 rounded text-xs transition-all"
                    >
                      🎨 Color
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded text-xs transition-all"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-2">
                  ID: {item.id} | Última actualización: Update #{updates}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Comparación lado a lado */}
      {showComparison && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">⚖️ Comparación: DOM Real vs Virtual DOM</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <DOMSimulation 
              title="DOM Real (Simulado)"
              items={items}
              inefficient={true}
            />
            <DOMSimulation 
              title="Virtual DOM (React)"
              items={items}
              inefficient={false}
            />
          </div>
          <div className="mt-6 bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
            <h4 className="font-semibold text-yellow-800 mb-2">💡 Observa la diferencia:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• El DOM real (simulado) muestra animaciones pulsantes indicando re-renderizado completo</li>
              <li>• El Virtual DOM solo actualiza los elementos que realmente cambiaron</li>
              <li>• React usa keys únicas para optimizar la reconciliación</li>
              <li>• El algoritmo de diffing minimiza las operaciones costosas del DOM</li>
            </ul>
          </div>
        </div>
      )}

      {/* Explicación técnica del proceso */}
      <div className="bg-indigo-50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-indigo-800 mb-4">🔬 Proceso del Virtual DOM</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl mb-2">1️⃣</div>
            <h4 className="font-semibold text-indigo-700 mb-2">Estado Cambia</h4>
            <p className="text-sm text-gray-600">
              Cuando llamas a setState o usas hooks, React marca el componente para re-renderizado.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl mb-2">2️⃣</div>
            <h4 className="font-semibold text-indigo-700 mb-2">Diffing Algorithm</h4>
            <p className="text-sm text-gray-600">
              React compara el nuevo Virtual DOM con el anterior usando su algoritmo de diffing.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <div className="text-2xl mb-2">3️⃣</div>
            <h4 className="font-semibold text-indigo-700 mb-2">DOM Update</h4>
            <p className="text-sm text-gray-600">
              Solo los cambios mínimos necesarios se aplican al DOM real de manera eficiente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualDOMPage;