import React, { useState } from 'react';

// Componente hijo que recibe props
const UserCard = ({ name, age, email, avatar, isOnline, onToggleOnline, children }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      <div className="flex items-start gap-4">
        <div className="relative">
          <img 
            src={avatar || 'https://via.placeholder.com/64x64/6366f1/ffffff?text=👤'} 
            alt={`${name}'s avatar`}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${
            isOnline ? 'bg-green-500' : 'bg-gray-400'
          }`}></div>
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-1">{name}</h3>
          <p className="text-gray-600 mb-2">{email}</p>
          <p className="text-sm text-gray-500 mb-3">Edad: {age} años</p>
          
          <button
            onClick={onToggleOnline}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isOnline 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {isOnline ? '🔴 Desconectar' : '🟢 Conectar'}
          </button>
        </div>
      </div>
      
      {children && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <h4 className="font-medium text-gray-700 mb-2">Información adicional:</h4>
          <div className="bg-gray-50 p-3 rounded-lg">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

// Componente para demostrar diferentes tipos de props
const PropTypeDemo = ({ title, value, type, description }) => {
  const renderValue = () => {
    switch (type) {
      case 'string':
        return <span className="text-green-600 font-mono">"{value}"</span>;
      case 'number':
        return <span className="text-blue-600 font-mono">{value}</span>;
      case 'boolean':
        return <span className="text-purple-600 font-mono">{value.toString()}</span>;
      case 'array':
        return <span className="text-orange-600 font-mono">[{value.join(', ')}]</span>;
      case 'object':
        return <span className="text-red-600 font-mono">{JSON.stringify(value)}</span>;
      case 'function':
        return <span className="text-indigo-600 font-mono">function() {'{...}'}</span>;
      default:
        return <span className="text-gray-600 font-mono">{String(value)}</span>;
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <h4 className="font-semibold text-gray-800 mb-2">{title}</h4>
      <div className="mb-2">
        <span className="text-sm text-gray-500">Tipo: </span>
        <span className="text-sm font-medium text-gray-700">{type}</span>
      </div>
      <div className="mb-2">
        <span className="text-sm text-gray-500">Valor: </span>
        {renderValue()}
      </div>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  );
};

// Componente principal de la página
const PropsPage = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'Ana García',
      age: 25,
      email: 'ana@example.com',
      avatar: 'https://via.placeholder.com/64x64/f472b6/ffffff?text=A',
      isOnline: true
    },
    {
      id: 2,
      name: 'Carlos López',
      age: 30,
      email: 'carlos@example.com',
      avatar: 'https://via.placeholder.com/64x64/3b82f6/ffffff?text=C',
      isOnline: false
    },
    {
      id: 3,
      name: 'María Rodríguez',
      age: 28,
      email: 'maria@example.com',
      avatar: 'https://via.placeholder.com/64x64/10b981/ffffff?text=M',
      isOnline: true
    }
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    age: '',
    email: ''
  });

  const toggleUserOnline = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, isOnline: !user.isOnline }
        : user
    ));
  };

  const addUser = () => {
    if (newUser.name && newUser.age && newUser.email) {
      const user = {
        id: Date.now(),
        name: newUser.name,
        age: parseInt(newUser.age),
        email: newUser.email,
        avatar: `https://via.placeholder.com/64x64/6366f1/ffffff?text=${newUser.name[0].toUpperCase()}`,
        isOnline: Math.random() > 0.5
      };
      setUsers([...users, user]);
      setNewUser({ name: '', age: '', email: '' });
    }
  };

  // Ejemplos de diferentes tipos de props
  const propExamples = [
    {
      title: 'String Prop',
      value: 'Hola React',
      type: 'string',
      description: 'Cadenas de texto simples'
    },
    {
      title: 'Number Prop',
      value: 42,
      type: 'number',
      description: 'Números enteros o decimales'
    },
    {
      title: 'Boolean Prop',
      value: true,
      type: 'boolean',
      description: 'Valores verdadero/falso'
    },
    {
      title: 'Array Prop',
      value: ['React', 'Vue', 'Angular'],
      type: 'array',
      description: 'Listas de elementos'
    },
    {
      title: 'Object Prop',
      value: { name: 'Usuario', role: 'admin' },
      type: 'object',
      description: 'Objetos con propiedades'
    },
    {
      title: 'Function Prop',
      value: 'callback function',
      type: 'function',
      description: 'Funciones para comunicación entre componentes'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-blue-800 mb-4">📦 Props en React</h2>
        <p className="text-gray-700 mb-4">
          Las <strong>props</strong> (propiedades) son argumentos que se pasan a los componentes React. 
          Son de solo lectura y permiten que los componentes padres pasen datos a los componentes hijos.
        </p>
        
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
            <h3 className="font-semibold text-blue-700 mb-2">Características</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Solo lectura (immutable)</li>
              <li>• Flujo unidireccional (padre → hijo)</li>
              <li>• Pueden ser cualquier tipo de dato</li>
              <li>• Incluye children como prop especial</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
            <h3 className="font-semibold text-green-700 mb-2">Casos de uso</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Pasar datos entre componentes</li>
              <li>• Configurar comportamiento</li>
              <li>• Callbacks para comunicación</li>
              <li>• Renderizado condicional</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tipos de Props */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">🎯 Tipos de Props</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {propExamples.map((example, index) => (
            <PropTypeDemo
              key={index}
              title={example.title}
              value={example.value}
              type={example.type}
              description={example.description}
            />
          ))}
        </div>
      </div>

      {/* Formulario para agregar usuario */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">➕ Agregar Nuevo Usuario</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nombre completo"
            value={newUser.name}
            onChange={(e) => setNewUser({...newUser, name: e.target.value})}
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            type="number"
            placeholder="Edad"
            value={newUser.age}
            onChange={(e) => setNewUser({...newUser, age: e.target.value})}
            className="p-3 border border-gray-300 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({...newUser, email: e.target.value})}
            className="p-3 border border-gray-300 rounded-lg"
          />
          <button
            onClick={addUser}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            Agregar
          </button>
        </div>
      </div>

      {/* Lista de usuarios usando props */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4">👥 Usuarios (Componentes con Props)</h3>
        <div className="space-y-4">
          {users.map(user => (
            <UserCard
              key={user.id}
              name={user.name}
              age={user.age}
              email={user.email}
              avatar={user.avatar}
              isOnline={user.isOnline}
              onToggleOnline={() => toggleUserOnline(user.id)}
            >
              <div className="text-sm text-gray-600">
                <p>• ID de usuario: {user.id}</p>
                <p>• Estado: {user.isOnline ? '🟢 En línea' : '🔴 Desconectado'}</p>
                <p>• Agregado: {new Date().toLocaleDateString()}</p>
              </div>
            </UserCard>
          ))}
        </div>
      </div>

      {/* Estadísticas */}
      <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-6 rounded-lg">
        <h3 className="text-xl font-semibold mb-4">📊 Estadísticas de Props</h3>
        <div className="grid gap-4 md:grid-cols-4">
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600">{users.length}</div>
            <div className="text-sm text-gray-600">Total Usuarios</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600">
              {users.filter(u => u.isOnline).length}
            </div>
            <div className="text-sm text-gray-600">En Línea</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-red-600">
              {users.filter(u => !u.isOnline).length}
            </div>
            <div className="text-sm text-gray-600">Desconectados</div>
          </div>
          <div className="bg-white p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(users.reduce((sum, u) => sum + u.age, 0) / users.length) || 0}
            </div>
            <div className="text-sm text-gray-600">Edad Promedio</div>
          </div>
        </div>
      </div>

      {/* Ejemplo de código */}
      <div className="bg-gray-900 text-green-400 p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4 text-white">💻 Ejemplo de Código: Props</h3>
        <pre className="text-sm overflow-x-auto">
{`// Componente padre pasando props
const Parent = () => {
  const handleClick = () => alert('¡Hola!');
  
  return (
    <UserCard
      name="Ana García"
      age={25}
      email="ana@example.com"
      isOnline={true}
      onToggleOnline={handleClick}
    >
      <p>Información adicional aquí</p>
    </UserCard>
  );
};

// Componente hijo recibiendo props
const UserCard = ({ name, age, email, isOnline, onToggleOnline, children }) => {
  return (
    <div>
      <h3>{name}</h3>
      <p>Edad: {age}</p>
      <p>Email: {email}</p>
      <button onClick={onToggleOnline}>
        {isOnline ? 'Desconectar' : 'Conectar'}
      </button>
      {children}
    </div>
  );
};`}
        </pre>
      </div>

      {/* Conceptos avanzados */}
      <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400">
        <h3 className="text-lg font-semibold mb-4 text-yellow-800">🎯 Conceptos Importantes</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Props vs State</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>Props:</strong> Datos externos, inmutables</li>
              <li>• <strong>State:</strong> Datos internos, mutables</li>
              <li>• Props fluyen hacia abajo</li>
              <li>• State se mantiene en el componente</li>
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg">
            <h4 className="font-semibold text-gray-800 mb-2">Buenas Prácticas</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Usar nombres descriptivos</li>
              <li>• Validar tipos con PropTypes</li>
              <li>• Proporcionar valores por defecto</li>
              <li>• Evitar props drilling excesivo</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropsPage;