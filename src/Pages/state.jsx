import React, { useState } from 'react';

const StatePage = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [showCompleted, setShowCompleted] = useState(true);

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
      setNewTodo('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const filteredTodos = showCompleted ? todos : todos.filter(todo => !todo.completed);

  return (
    <div className="space-y-6">
      <div className="bg-purple-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-purple-800 mb-4">🔄 State en React</h2>
        <p className="text-gray-700 mb-4">
          El <strong>state</strong> es el estado interno de un componente que puede cambiar con el tiempo. 
          Cuando el state cambia, React re-renderiza el componente automáticamente.
        </p>
        
        <div className="bg-white p-4 rounded border-l-4 border-purple-400">
          <h3 className="font-semibold mb-2">Características del State:</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Es mutable (puede cambiar con el tiempo)</li>
            <li>Cuando cambia, React re-renderiza el componente</li>
            <li>Se inicializa con useState() en componentes funcionales</li>
            <li>Las actualizaciones son asíncronas</li>
            <li>No se debe mutar directamente, usar setState</li>
          </ul>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Contador */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Contador Simple</h3>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-4">{count}</div>
            <div className="space-x-2">
              <button 
                onClick={() => setCount(count - 1)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                -
              </button>
              <button 
                onClick={() => setCount(0)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
              >
                Reset
              </button>
              <button 
                onClick={() => setCount(count + 1)}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
              >
                +
              </button>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">
              <strong>Estado actual:</strong> count = {count}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Cada clic actualiza el estado y re-renderiza el componente
            </p>
          </div>
        </div>

        {/* Input controlado */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Input Controlado</h3>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Escribe tu nombre..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
          />
          <div className="mb-4">
            <p className="text-gray-700">
              {name ? `Hola, ${name}! 👋` : 'Escribe algo para ver el estado en acción'}
            </p>
          </div>
          
          <div className="p-3 bg-gray-50 rounded">
            <p className="text-sm text-gray-600">
              <strong>Estado actual:</strong> name = "{name}"
            </p>
            <p className="text-xs text-gray-500 mt-1">
              El valor del input está controlado por el estado React
            </p>
          </div>
        </div>
      </div>

      {/* Lista de Tareas */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Lista de Tareas (State Complejo)</h3>
        
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Nueva tarea..."
            className="flex-1 p-3 border border-gray-300 rounded-lg"
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button 
            onClick={addTodo}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Agregar
          </button>
        </div>

        <div className="mb-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={showCompleted}
              onChange={(e) => setShowCompleted(e.target.checked)}
              className="mr-2"
            />
            Mostrar tareas completadas
          </label>
        </div>

        <div className="space-y-2">
          {filteredTodos.map(todo => (
            <div 
              key={todo.id}
              className={`p-3 rounded-lg border flex items-center justify-between transition-colors ${
                todo.completed ? 'bg-gray-100 text-gray-500' : 'bg-blue-50'
              }`}
            >
              <span className={todo.completed ? 'line-through' : ''}>{todo.text}</span>
              <button
                onClick={() => toggleTodo(todo.id)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  todo.completed 
                    ? 'bg-gray-500 text-white hover:bg-gray-600' 
                    : 'bg-green-500 text-white hover:bg-green-600'
                }`}
              >
                {todo.completed ? 'Desmarcar' : 'Completar'}
              </button>
            </div>
          ))}
        </div>
        
        {todos.length === 0 && (
          <p className="text-gray-500 text-center py-8">No hay tareas aún. ¡Agrega una!</p>
        )}
        
        <div className="mt-4 p-4 bg-purple-50 rounded-lg">
          <h4 className="font-semibold text-purple-800 mb-2">Estado del Array de Tareas:</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="font-medium">Total:</span> {todos.length}
            </div>
            <div>
              <span className="font-medium">Completadas:</span> {todos.filter(t => t.completed).length}
            </div>
            <div>
              <span className="font-medium">Pendientes:</span> {todos.filter(t => !t.completed).length}
            </div>
            <div>
              <span className="font-medium">Mostrando:</span> {filteredTodos.length}
            </div>
          </div>
        </div>
      </div>

      {/* Ejemplos de actualización de estado */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">🔍 Conceptos Clave del State</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-purple-700 mb-2">Inmutabilidad</h4>
            <p className="text-sm text-gray-600">Siempre crear nuevos objetos/arrays en lugar de mutar los existentes</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">
              setTodos([...todos, newTodo])
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-blue-700 mb-2">Asíncrono</h4>
            <p className="text-sm text-gray-600">Las actualizaciones de state pueden ser asíncronas</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">
              setCount(prev =&gt; prev + 1)
            </code>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-green-700 mb-2">Re-rendering</h4>
            <p className="text-sm text-gray-600">Cada cambio de state causa un re-render del componente</p>
            <code className="text-xs bg-gray-100 p-1 rounded mt-2 block">
              useState() → setState() → render
            </code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatePage;