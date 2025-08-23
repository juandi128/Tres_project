import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useAppContext } from '../Componentes/AppContext';

// Custom Hooks
const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => setCount(prev => prev + 1), []);
  const decrement = useCallback(() => setCount(prev => prev - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  
  return { count, increment, decrement, reset };
};

const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(initialValue);
  
  const setStoredValue = (newValue) => {
    setValue(newValue);
    // Nota: En un entorno real usaríamos localStorage aquí
    console.log(`Guardaría en localStorage: ${key} = ${JSON.stringify(newValue)}`);
  };
  
  return [value, setStoredValue];
};

const useTimer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds(seconds => seconds + 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const start = () => setIsActive(true);
  const stop = () => setIsActive(false);
  const reset = () => {
    setSeconds(0);
    setIsActive(false);
  };

  return { seconds, isActive, start, stop, reset };
};

const HooksPage = () => {
  const { state, dispatch } = useAppContext();
  const counter = useCounter(0);
  const [name, setName] = useLocalStorage('userName', '');
  const [items, setItems] = useState(['React', 'Vue', 'Angular', 'Svelte', 'Next.js']);
  const [filter, setFilter] = useState('');
  const [showEffectDemo, setShowEffectDemo] = useState(false);
  const [effectCount, setEffectCount] = useState(0);
  const timer = useTimer();

  // useMemo para optimizar filtrado
  const filteredItems = useMemo(() => {
    console.log('🔍 Filtrando items...');
    return items.filter(item => 
      item.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);

  // useCallback para optimizar funciones
  const expensiveCalculation = useCallback((num) => {
    console.log('🧮 Realizando cálculo costoso...');
    let result = 0;
    for (let i = 0; i < num * 100000; i++) {
      result += i;
    }
    return result;
  }, []);

  // useEffect para efectos secundarios
  useEffect(() => {
    console.log('🔄 Componente montado o items cambiaron');
    setEffectCount(prev => prev + 1);
    
    return () => {
      console.log('🧹 Cleanup del efecto');
    };
  }, [items]);

  // useEffect con dependencias vacías (solo al montar)
  useEffect(() => {
    console.log('🌱 Componente montado (solo una vez)');
    document.title = 'React Hooks Demo';
    
    return () => {
      console.log('🗑️ Componente desmontado');
      document.title = 'React App';
    };
  }, []);

  const addRandomItem = () => {
    const frameworks = ['Remix', 'Gatsby', 'Nuxt.js', 'SvelteKit', 'Solid.js', 'Qwik'];
    const randomFramework = frameworks[Math.floor(Math.random() * frameworks.length)];
    if (!items.includes(randomFramework)) {
      setItems([...items, randomFramework]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-yellow-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-yellow-800 mb-4">🪝 Hooks en React</h2>
        <p className="text-gray-700 mb-4">
          Los Hooks permiten usar estado y otras características de React en componentes funcionales.
          Son funciones que te permiten "engancharte" al estado y ciclo de vida de React.
        </p>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white p-3 rounded border-l-4 border-yellow-400">
            <h4 className="font-semibold">useState</h4>
            <p className="text-sm text-gray-600">Manejo de estado local</p>
          </div>
          <div className="bg-white p-3 rounded border-l-4 border-yellow-400">
            <h4 className="font-semibold">useEffect</h4>
            <p className="text-sm text-gray-600">Efectos secundarios</p>
          </div>
          <div className="bg-white p-3 rounded border-l-4 border-yellow-400">
            <h4 className="font-semibold">useMemo</h4>
            <p className="text-sm text-gray-600">Memorización de valores</p>
          </div>
          <div className="bg-white p-3 rounded border-l-4 border-yellow-400">
            <h4 className="font-semibold">useCallback</h4>
            <p className="text-sm text-gray-600">Memorización de funciones</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Hook personalizado useCounter */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">🔢 Hook Personalizado: useCounter</h3>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-4">{counter.count}</div>
            <div className="space-x-2 mb-4">
              <button 
                onClick={counter.decrement} 
                className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                -
              </button>
              <button 
                onClick={counter.reset} 
                className="px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Reset
              </button>
              <button 
                onClick={counter.increment} 
                className="px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                +
              </button>
            </div>
          </div>
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            Hook reutilizable que encapsula la lógica de un contador
          </div>
        </div>

        {/* useContext con Redux pattern */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">🔗 useContext + useReducer</h3>
          <p className="mb-4">Contador global: <span className="font-bold text-blue-600">{state.counter}</span></p>
          <button
            onClick={() => dispatch({ type: 'INCREMENT_COUNTER' })}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors mb-4"
          >
            Incrementar Contador Global
          </button>
          <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
            Estado compartido entre componentes usando Context API
          </div>
        </div>
      </div>

      {/* useTimer hook personalizado */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">⏰ Hook Personalizado: useTimer</h3>
        <div className="text-center mb-4">
          <div className="text-2xl font-bold text-green-600 mb-2">
            {Math.floor(timer.seconds / 60)}:{(timer.seconds % 60).toString().padStart(2, '0')}
          </div>
          <div className="space-x-2">
            <button
              onClick={timer.start}
              disabled={timer.isActive}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:opacity-50 transition-colors"
            >
              ▶️ Start
            </button>
            <button
              onClick={timer.stop}
              disabled={!timer.isActive}
              className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 disabled:opacity-50 transition-colors"
            >
              ⏸️ Pause
            </button>
            <button
              onClick={timer.reset}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
            >
              🔄 Reset
            </button>
          </div>
        </div>
      </div>

      {/* useMemo demo */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">🧠 useMemo para Optimización</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filtrar frameworks..."
              className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            />
            
            <button
              onClick={addRandomItem}
              className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
            >
              Agregar Framework Aleatorio
            </button>
          </div>
          
          <div>
            <p className="font-semibold mb-2">Frameworks filtrados:</p>
            <div className="flex flex-wrap gap-2">
              {filteredItems.map((item, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded">
          <p className="text-sm text-blue-700">
            <strong>useMemo:</strong> El filtrado se optimiza - solo se recalcula cuando cambian los items o el filtro.
            Revisa la consola para ver cuándo se ejecuta.
          </p>
        </div>
      </div>

      {/* useEffect demos */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">⚡ useEffect en Acción</h3>
        
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h4 className="font-semibold mb-2">Efecto con Dependencias</h4>
            <p className="text-sm text-gray-600 mb-2">
              Se ejecuta cuando el array de items cambia
            </p>
            <p className="font-medium">Efectos ejecutados: {effectCount}</p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-2">useLocalStorage Hook</h4>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre..."
              className="w-full p-2 border border-gray-300 rounded"
            />
            <p className="text-sm text-gray-500 mt-1">
              {name && `Hola, ${name}!`} (Simula localStorage)
            </p>
          </div>
        </div>
      </div>

      {/* useCallback demo */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">🔧 useCallback para Optimización</h3>
        <button
          onClick={() => {
            const result = expensiveCalculation(1000);
            console.log('Resultado:', result);
          }}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
        >
          Ejecutar Cálculo Costoso
        </button>
        <p className="text-sm text-gray-500 mt-2">
          La función está memorizada con useCallback - revisa la consola para ver la optimización
        </p>
      </div>

      {/* Reglas de los Hooks */}
      <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">📋 Reglas de los Hooks</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-red-700 mb-2">❌ NO hacer</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Llamar hooks dentro de loops</li>
              <li>• Llamar hooks dentro de condiciones</li>
              <li>• Llamar hooks en funciones anidadas</li>
              <li>• Llamar hooks en componentes de clase</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-700 mb-2">✅ SÍ hacer</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Llamar hooks en el nivel superior</li>
              <li>• Llamar hooks en el mismo orden</li>
              <li>• Llamar hooks en componentes funcionales</li>
              <li>• Llamar hooks en custom hooks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HooksPage;