import React, { useState } from 'react';
import { useAppContext } from '../Componentes/AppContext';

const ReduxPage = () => {
  const { state, dispatch } = useAppContext();
  const [newTask, setNewTask] = useState('');
  const [userName, setUserName] = useState('');
  const [showStateTree, setShowStateTree] = useState(false);
  const [actionHistory, setActionHistory] = useState([]);

  const addTask = () => {
    if (newTask.trim()) {
      const action = { type: 'ADD_TASK', payload: newTask };
      dispatch(action);
      setActionHistory(prev => [...prev, { ...action, timestamp: new Date().toLocaleTimeString() }]);
      setNewTask('');
    }
  };

  const updateUser = () => {
    if (userName.trim()) {
      const action = { 
        type: 'SET_USER', 
        payload: { ...state.user, name: userName } 
      };
      dispatch(action);
      setActionHistory(prev => [...prev, { ...action, timestamp: new Date().toLocaleTimeString() }]);
      setUserName('');
    }
  };

  const dispatchWithHistory = (action) => {
    dispatch(action);
    setActionHistory(prev => [...prev, { ...action, timestamp: new Date().toLocaleTimeString() }]);
  };

  const completedTasks = state.tasks.filter(task => task.completed).length;
  const pendingTasks = state.tasks.filter(task => !task.completed).length;

  // Simular diferentes tipos de acciones
  const complexActions = [
    {
      name: 'Incrementar Contador x5',
      action: () => {
        for(let i = 0; i < 5; i++) {
          dispatchWithHistory({ type: 'INCREMENT_COUNTER' });
        }
      },
      description: 'Despacha múltiples acciones del mismo tipo'
    },
    {
      name: 'Agregar Tareas Múltiples',
      action: () => {
        const tasks = ['Estudiar React', 'Practicar Redux', 'Construir proyecto'];
        tasks.forEach(task => {
          dispatchWithHistory({ type: 'ADD_TASK', payload: task });
        });
      },
      description: 'Despacha múltiples acciones diferentes'
    },
    {
      name: 'Completar Todas las Tareas',
      action: () => {
        state.tasks.forEach(task => {
          if (!task.completed) {
            dispatchWithHistory({ type: 'TOGGLE_TASK', payload: task.id });
          }
        });
      },
      description: 'Actualiza múltiples elementos del estado'
    }
  ];

  const StateVisualization = ({ state }) => (
    <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm max-h-96 overflow-y-auto">
      <div className="text-green-300 mb-2 flex items-center justify-between">
        <span>🌳 Árbol de Estado Global:</span>
        <button
          onClick={() => setShowStateTree(!showStateTree)}
          className="px-2 py-1 bg-gray-700 text-white text-xs rounded hover:bg-gray-600"
        >
          {showStateTree ? 'Colapsar' : 'Expandir'}
        </button>
      </div>
      {showStateTree && (
        <pre className="whitespace-pre-wrap overflow-x-auto">
          {JSON.stringify(state, null, 2)}
        </pre>
      )}
      {!showStateTree && (
        <div className="space-y-1">
          <div>📊 user: {'{'}name: "{state.user.name}", email: "{state.user.email}"{'}'}  </div>
          <div>📝 tasks: Array({state.tasks.length}) [{state.tasks.length > 0 ? '...' : ''}]</div>
          <div>🔢 counter: {state.counter}</div>
          <div>📄 currentPage: "{state.currentPage}"</div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-indigo-800 mb-4">🏪 Redux Pattern con useReducer</h2>
        <p className="text-gray-700 mb-4">
          Redux es un patrón de manejo de estado predecible para aplicaciones JavaScript. 
          Aquí implementamos el patrón usando useReducer y Context API para crear un store global.
        </p>
        
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white p-4 rounded-lg border-l-4 border-indigo-400">
            <h3 className="font-semibold text-indigo-700 mb-2">🎯 Actions</h3>
            <p className="text-sm text-gray-600 mb-2">Objetos que describen qué pasó</p>
            <code className="text-xs bg-gray-100 p-1 rounded block">
              {`{ type: 'ADD_TASK', payload: 'Nueva tarea' }`}
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
            <h3 className="font-semibold text-purple-700 mb-2">⚙️ Reducer</h3>
            <p className="text-sm text-gray-600 mb-2">Función pura que especifica cómo cambia el estado</p>
            <code className="text-xs bg-gray-100 p-1 rounded block">
              {`(state, action) => newState`}
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
            <h3 className="font-semibold text-pink-700 mb-2">📦 Store</h3>
            <p className="text-sm text-gray-600 mb-2">Contiene el estado completo de la aplicación</p>
            <code className="text-xs bg-gray-100 p-1 rounded block">
              {`useReducer(reducer, initialState)`}
            </code>
          </div>
        </div>
      </div>

      {/* Visualización del Estado */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">🔍 Estado Global de la Aplicación</h3>
        <div className="grid gap-4 md:grid-cols-2 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-3 text-gray-800">👤 Información del Usuario</h4>
            <div className="space-y-2 text-sm">
              <p><strong>Nombre:</strong> {state.user.name}</p>
              <p><strong>Email:</strong> {state.user.email}</p>
            </div>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-semibold mb-3 text-gray-800">📊 Estadísticas de la App</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p><strong>Contador:</strong> {state.counter}</p>
                <p><strong>Página Actual:</strong> {state.currentPage}</p>
              </div>
              <div>
                <p><strong>Total Tareas:</strong> {state.tasks.length}</p>
                <p><strong>Completadas:</strong> {completedTasks}</p>
              </div>
            </div>
          </div>
        </div>
        
        <StateVisualization state={state} />
      </div>

      {/* Dispatch de Acciones */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Actualizar Usuario */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="text-indigo-600">🎯</span>
            Action: SET_USER
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nuevo nombre de usuario:
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Ingresa un nuevo nombre..."
                className="w-full p-3 border border-gray-300 rounded-lg"
                onKeyPress={(e) => e.key === 'Enter' && updateUser()}
              />
            </div>
            <button
              onClick={updateUser}
              disabled={!userName.trim()}
              className="w-full px-4 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Actualizar Usuario
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-indigo-50 rounded">
            <p className="text-sm text-indigo-700">
              <strong>Acción:</strong> Actualiza la información del usuario en el estado global
            </p>
          </div>
        </div>

        {/* Agregar Tarea */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <span className="text-green-600">🎯</span>
            Action: ADD_TASK
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nueva tarea:
              </label>
              <input
                type="text"
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Describe la tarea..."
                className="w-full p-3 border border-gray-300 rounded-lg"
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
              />
            </div>
            <button
              onClick={addTask}
              disabled={!newTask.trim()}
              className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Agregar Tarea
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-green-50 rounded">
            <p className="text-sm text-green-700">
              <strong>Acción:</strong> Añade una nueva tarea al array de tareas del estado
            </p>
          </div>
        </div>
      </div>

      {/* Acciones Complejas */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">🚀 Acciones Complejas</h3>
        <p className="text-gray-600 mb-4">
          Ejemplos de cómo despachar múltiples acciones para operaciones más complejas:
        </p>
        
        <div className="grid gap-4 md:grid-cols-3">
          {complexActions.map((item, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-2">{item.name}</h4>
              <p className="text-sm text-gray-600 mb-3">{item.description}</p>
              <button
                onClick={item.action}
                className="w-full px-3 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
              >
                Ejecutar
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Lista de Tareas desde el Store Global */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">📝 Tareas en el Store Global</h3>
        
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            <strong>Estado:</strong> {state.tasks.length} tareas | {completedTasks} completadas | {pendingTasks} pendientes
          </p>
        </div>

        <div className="space-y-2">
          {state.tasks.map(task => (
            <div 
              key={task.id}
              className={`p-4 rounded-lg border flex items-center justify-between transition-all duration-200 ${
                task.completed 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-blue-50 border-blue-200'
              }`}
            >
              <span className={`flex-1 ${task.completed ? 'line-through text-green-700' : 'text-blue-700'}`}>
                {task.text}
              </span>
              
              <div className="flex items-center gap-2 ml-4">
                <span className="text-xs text-gray-500">
                  ID: {task.id}
                </span>
                <button
                  onClick={() => dispatchWithHistory({ type: 'TOGGLE_TASK', payload: task.id })}
                  className={`px-3 py-1 rounded text-sm transition-colors ${
                    task.completed 
                      ? 'bg-gray-500 text-white hover:bg-gray-600' 
                      : 'bg-green-500 text-white hover:bg-green-600'
                  }`}
                >
                  {task.completed ? '↶ Desmarcar' : '✓ Completar'}
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {state.tasks.length === 0 && (
          <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
            <div className="text-4xl mb-2">📋</div>
            <p>No hay tareas en el store.</p>
            <p className="text-sm">¡Agrega una usando la acción ADD_TASK!</p>
          </div>
        )}
      </div>

      {/* Flujo de Datos Redux */}
      <div className="bg-gradient-to-r from-indigo-100 to-purple-100 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">🔄 Flujo Unidireccional de Datos</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="bg-white p-4 rounded-lg text-center border-2 border-indigo-200">
            <div className="text-3xl mb-2">🎯</div>
            <h4 className="font-semibold text-indigo-700 mb-1">1. Action</h4>
            <p className="text-sm text-gray-600">Usuario interactúa</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">dispatch(action)</code>
          </div>
          <div className="bg-white p-4 rounded-lg text-center border-2 border-purple-200">
            <div className="text-3xl mb-2">⚙️</div>
            <h4 className="font-semibold text-purple-700 mb-1">2. Reducer</h4>
            <p className="text-sm text-gray-600">Procesa la acción</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">newState = reducer(state, action)</code>
          </div>
          <div className="bg-white p-4 rounded-lg text-center border-2 border-pink-200">
            <div className="text-3xl mb-2">📦</div>
            <h4 className="font-semibold text-pink-700 mb-1">3. Store</h4>
            <p className="text-sm text-gray-600">Actualiza el estado</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">state = newState</code>
          </div>
          <div className="bg-white p-4 rounded-lg text-center border-2 border-green-200">
            <div className="text-3xl mb-2">🔄</div>
            <h4 className="font-semibold text-green-700 mb-1">4. Re-render</h4>
            <p className="text-sm text-gray-600">UI se actualiza</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">Component(newState)</code>
          </div>
        </div>
      </div>

      {/* Historial de Acciones */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">📜 Historial de Acciones</h3>
          <button
            onClick={() => setActionHistory([])}
            className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
          >
            Limpiar Historial
          </button>
        </div>
        
        <div className="max-h-64 overflow-y-auto space-y-2">
          {actionHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-3xl mb-2">📋</div>
              <p>No hay acciones en el historial</p>
              <p className="text-sm">Las acciones aparecerán aquí cuando interactúes con la aplicación</p>
            </div>
          ) : (
            actionHistory.slice(-10).reverse().map((action, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded border-l-4 border-blue-400">
                <div className="flex items-center justify-between">
                  <code className="text-sm font-mono text-blue-600">
                    {action.type}
                  </code>
                  <span className="text-xs text-gray-500">{action.timestamp}</span>
                </div>
                {action.payload && (
                  <div className="mt-1 text-sm text-gray-700">
                    <strong>Payload:</strong> {JSON.stringify(action.payload)}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
        
        {actionHistory.length > 10 && (
          <div className="mt-2 text-xs text-gray-500 text-center">
            Mostrando las últimas 10 acciones de {actionHistory.length} total
          </div>
        )}
      </div>

      {/* Controles Adicionales */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">🎮 Controles Adicionales</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <button
            onClick={() => dispatchWithHistory({ type: 'INCREMENT_COUNTER' })}
            className="px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            ➕ Incrementar Contador
          </button>
          <button
            onClick={() => dispatchWithHistory({ type: 'DECREMENT_COUNTER' })}
            className="px-4 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            ➖ Decrementar Contador
          </button>
          <button
            onClick={() => dispatchWithHistory({ type: 'RESET_COUNTER' })}
            className="px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            🔄 Reset Contador
          </button>
          <button
            onClick={() => dispatchWithHistory({ type: 'CLEAR_TASKS' })}
            className="px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            🗑️ Limpiar Tareas
          </button>
        </div>
      </div>

      {/* Principios de Redux */}
      <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400">
        <h3 className="text-lg font-semibold mb-4 text-yellow-800">📚 Principios Fundamentales de Redux</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-yellow-700 mb-2">🎯 Single Source of Truth</h4>
            <p className="text-sm text-gray-700">
              El estado de toda tu aplicación se almacena en un árbol de objetos dentro de un único store.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-yellow-700 mb-2">🔒 State is Read-Only</h4>
            <p className="text-sm text-gray-700">
              La única forma de cambiar el estado es emitiendo una acción, un objeto describiendo qué pasó.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-yellow-700 mb-2">🔧 Pure Functions</h4>
            <p className="text-sm text-gray-700">
              Los cambios se realizan con funciones puras llamadas reducers que toman el estado anterior y una acción.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReduxPage;