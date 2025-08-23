import React, { useState } from 'react';

// Componente de clase para demostrar ciclo de vida
class LifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      logs: ['Constructor: Componente creado']
    };
  }

  componentDidMount() {
    this.addLog('componentDidMount: Componente montado en el DOM');
    this.timer = setInterval(() => {
      this.setState(prev => ({ count: prev.count + 1 }));
    }, 2000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      this.addLog(`componentDidUpdate: Count cambió de ${prevState.count} a ${this.state.count}`);
    }
  }

  componentWillUnmount() {
    this.addLog('componentWillUnmount: Componente será desmontado');
    clearInterval(this.timer);
  }

  addLog = (message) => {
    this.setState(prev => ({
      logs: [...prev.logs.slice(-9), `${new Date().toLocaleTimeString()}: ${message}`]
    }));
  }

  render() {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Componente de Clase (Ciclo de Vida)</h3>
        <div className="mb-4">
          <p className="text-2xl font-bold text-blue-600 mb-2">Contador Automático: {this.state.count}</p>
          <div className="space-x-2">
            <button 
              onClick={() => this.setState(prev => ({ count: prev.count + 5 }))}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              +5 Manual
            </button>
            <button 
              onClick={() => this.setState({ count: 0 })}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
        
        <div className="bg-gray-50 p-4 rounded-lg max-h-64 overflow-y-auto">
          <h4 className="font-semibold mb-2">Logs del Ciclo de Vida:</h4>
          {this.state.logs.map((log, index) => (
            <div key={index} className="text-sm text-gray-700 mb-1 font-mono">
              {log}
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-green-50 rounded">
          <p className="text-sm text-green-700">
            <strong>Información:</strong> Este componente se actualiza automáticamente cada 2 segundos
          </p>
        </div>
      </div>
    );
  }
}

const LifecyclePage = () => {
  const [showDemo, setShowDemo] = useState(true);

  return (
    <div className="space-y-6">
      <div className="bg-green-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-green-800 mb-4">♻️ Ciclo de Vida de Componentes</h2>
        <p className="text-gray-700 mb-4">
          El ciclo de vida de un componente React incluye tres fases principales: Montaje, Actualizacion y Desmontaje.
          Cada fase tiene métodos específicos que se ejecutan automáticamente.
        </p>
        
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
            <h3 className="font-semibold text-green-700 mb-2">🌱 Montaje</h3>
            <p className="text-sm text-gray-600 mb-2">Cuando el componente se crea</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• constructor()</li>
              <li>• render()</li>
              <li>• componentDidMount()</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
            <h3 className="font-semibold text-blue-700 mb-2">🔄 Actualización</h3>
            <p className="text-sm text-gray-600 mb-2">Cuando props o state cambian</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• render()</li>
              <li>• componentDidUpdate()</li>
              <li>• shouldComponentUpdate()</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-red-400">
            <h3 className="font-semibold text-red-700 mb-2">🗑️ Desmontaje</h3>
            <p className="text-sm text-gray-600 mb-2">Cuando el componente se elimina</p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• componentWillUnmount()</li>
              <li>• Limpieza de recursos</li>
              <li>• Cancelar timers/requests</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setShowDemo(!showDemo)}
          className={`px-6 py-3 rounded-lg transition-colors font-medium ${
            showDemo 
              ? 'bg-red-500 text-white hover:bg-red-600' 
              : 'bg-green-500 text-white hover:bg-green-600'
          }`}
        >
          {showDemo ? '🗑️ Desmontar Componente' : '🌱 Montar Componente'}
        </button>
        
        <div className="flex items-center px-4 py-2 bg-gray-100 rounded-lg">
          <div className={`w-3 h-3 rounded-full mr-2 ${showDemo ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm font-medium">
            {showDemo ? 'Componente Montado' : 'Componente Desmontado'}
          </span>
        </div>
      </div>

      {showDemo && <LifecycleDemo />}

      {/* Explicación detallada */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">📋 Métodos del Ciclo de Vida Explicados</h3>
        
        <div className="space-y-4">
          <div className="border-l-4 border-green-400 pl-4">
            <h4 className="font-semibold text-green-700">constructor(props)</h4>
            <p className="text-sm text-gray-600">
              Se ejecuta cuando se crea el componente. Se usa para inicializar el estado y vincular métodos.
            </p>
          </div>
          
          <div className="border-l-4 border-blue-400 pl-4">
            <h4 className="font-semibold text-blue-700">componentDidMount()</h4>
            <p className="text-sm text-gray-600">
              Se ejecuta después de que el componente se monta en el DOM. Ideal para hacer llamadas a APIs, 
              suscribirse a eventos o iniciar timers.
            </p>
          </div>
          
          <div className="border-l-4 border-yellow-400 pl-4">
            <h4 className="font-semibold text-yellow-700">componentDidUpdate(prevProps, prevState)</h4>
            <p className="text-sm text-gray-600">
              Se ejecuta después de que el componente se actualiza. Útil para realizar operaciones 
              después de cambios en props o state.
            </p>
          </div>
          
          <div className="border-l-4 border-red-400 pl-4">
            <h4 className="font-semibold text-red-700">componentWillUnmount()</h4>
            <p className="text-sm text-gray-600">
              Se ejecuta justo antes de que el componente se desmonte. Crítico para limpiar recursos 
              como timers, suscripciones o requests para evitar memory leaks.
            </p>
          </div>
        </div>
      </div>

      {/* Comparación con Hooks */}
      <div className="bg-gradient-to-r from-green-100 to-blue-100 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">🪝 Equivalentes con Hooks</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Componentes de Clase</h4>
            <div className="space-y-2 text-sm">
              <div><strong>componentDidMount</strong> - Montaje</div>
              <div><strong>componentDidUpdate</strong> - Actualización</div>
              <div><strong>componentWillUnmount</strong> - Limpieza</div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Hooks Equivalentes</h4>
            <div className="space-y-2 text-sm">
              <div><strong>useEffect(() =&gt; {}, [])</strong> - Montaje</div>
              <div><strong>useEffect(() =&gt; {})</strong> - Actualización</div>
              <div><strong>useEffect(() =&gt; () =&gt; {})</strong> - Limpieza</div>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded">
          <p className="text-sm text-blue-700">
            💡 <strong>Nota:</strong> Los hooks como useEffect combinan múltiples métodos del ciclo de vida 
            en una sola función, haciendo el código más conciso y fácil de entender.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LifecyclePage;