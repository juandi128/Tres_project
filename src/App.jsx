import React, { useState, useEffect, useReducer, useContext, createContext, useMemo, useCallback, useRef } from 'react';

// Global styles with modern design
const GlobalStyles = () => (
  <style>{`
    .slide-up {
      animation: slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    @keyframes slideUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .fade-in-fast {
      animation: fadeInFast 0.3s ease-out;
    }
    
    @keyframes fadeInFast {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    .scale-in {
      animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    
    @keyframes scaleIn {
      from {
        transform: scale(0.8);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
    
    .float-card {
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
    
    .float-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }
    
    .glass-effect {
      background: rgba(255, 255, 255, 0.25);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    
    .gradient-border {
      position: relative;
      background: white;
    }
    
    .gradient-border::before {
      content: '';
      position: absolute;
      inset: 0;
      padding: 2px;
      background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
      border-radius: inherit;
      mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
      mask-composite: xor;
    }
    
    .text-gradient {
      background: linear-gradient(135deg, #667eea, #764ba2);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    .pulse-ring {
      animation: pulseRing 2s infinite;
    }
    
    @keyframes pulseRing {
      0% {
        box-shadow: 0 0 0 0 rgba(102, 126, 234, 0.7);
      }
      70% {
        box-shadow: 0 0 0 15px rgba(102, 126, 234, 0);
      }
      100% {
        box-shadow: 0 0 0 0 rgba(102, 126, 234, 0);
      }
    }
  `}</style>
);

// Context for state management
const AppContext = createContext();

const initialState = {
  user: { name: 'Juan PÃ©rez', email: 'juan@example.com' },
  tasks: [
    { id: 1, text: 'Aprender React', completed: true },
    { id: 2, text: 'Dominar Hooks', completed: false },
    { id: 3, text: 'Construir una app', completed: false }
  ],
  counter: 0,
  currentPage: 'inicio'
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_TASK':
      const newTask = {
        id: Date.now(),
        text: action.payload,
        completed: false
      };
      return { ...state, tasks: [...state.tasks, newTask] };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task
        )
      };
    case 'CLEAR_TASKS':
      return { ...state, tasks: [] };
    case 'INCREMENT_COUNTER':
      return { ...state, counter: state.counter + 1 };
    case 'DECREMENT_COUNTER':
      return { ...state, counter: state.counter - 1 };
    case 'RESET_COUNTER':
      return { ...state, counter: 0 };
    default:
      return state;
  }
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

// Custom Hooks
const useCounter = (initialValue = 0) => {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => setCount(prev => prev + 1), []);
  const decrement = useCallback(() => setCount(prev => prev - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  
  return { count, increment, decrement, reset };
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

const useMemoryGame = () => {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  const initializeGame = useCallback(() => {
    const values = ['useState', 'useEffect', 'useContext', 'useMemo', 'useCallback', 'useReducer'];
    const gameCards = [...values, ...values].map((value, index) => ({
      id: index,
      value,
      isFlipped: false
    })).sort(() => Math.random() - 0.5);
    
    setCards(gameCards);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameWon(false);
  }, []);

  const flipCard = useCallback((id) => {
    if (flipped.length === 2 || flipped.includes(id) || matched.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = newFlipped;
      const firstCard = cards.find(card => card.id === first);
      const secondCard = cards.find(card => card.id === second);

      if (firstCard.value === secondCard.value) {
        setMatched(prev => [...prev, first, second]);
        setFlipped([]);
        
        if (matched.length + 2 === cards.length) {
          setGameWon(true);
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  }, [flipped, matched, cards]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  return { cards, flipped, matched, moves, gameWon, flipCard, initializeGame };
};

// Header Component
const Header = ({ title, subtitle, showUser = false }) => {
  const { state } = useAppContext();
  
  return (
    <header className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-gradient bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{title}</h1>
            <p className="text-2xl text-slate-300 max-w-2xl">{subtitle}</p>
          </div>
          {showUser && (
            <div className="glass-effect p-6 rounded-2xl scale-in">
              <div className="text-right">
                <p className="font-semibold text-lg">{state.user.name}</p>
                <p className="text-blue-300">{state.user.email}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// Navigation Component
const Navigation = () => {
  const { state, dispatch } = useAppContext();
  
  const pages = [
    { id: 'inicio', name: 'Inicio' },
    { id: 'props', name: 'Props' },
    { id: 'state', name: 'State' },
    { id: 'lifecycle', name: 'Lifecycle' },
    { id: 'hooks', name: 'Hooks' },
    { id: 'virtualdom', name: 'Virtual DOM' },
    { id: 'redux', name: 'Redux' }
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex space-x-1 overflow-x-auto py-3">
          {pages.map(page => (
            <button
              key={page.id}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: page.id })}
              className={`px-6 py-3 rounded-xl transition-all duration-300 whitespace-nowrap font-medium ${
                state.currentPage === page.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg transform scale-105'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {page.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer = () => (
  <footer className="bg-slate-900 text-white py-12 mt-16">
    <div className="max-w-7xl mx-auto px-6 text-center">
      <p className="text-slate-400 text-lg">React Learning Platform</p>
      <p className="text-slate-500 mt-2">Conceptos fundamentales con ejemplos interactivos</p>
    </div>
  </footer>
);

// Page Components
const InicioPage = () => {
  const { state } = useAppContext();
  
  return (
    <div className="space-y-12 slide-up">
      <div className="bg-gradient-to-br from-blue-500 via-purple-600 to-slate-800 text-white p-12 rounded-3xl shadow-2xl">
        <h2 className="text-5xl font-bold mb-8 text-center">React Learning Platform</h2>
        <p className="text-xl mb-12 text-center opacity-90 max-w-3xl mx-auto">
          Domina los conceptos fundamentales de React a travÃ©s de ejemplos interactivos y ejercicios prÃ¡cticos
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: 'Props', desc: 'ComunicaciÃ³n entre componentes', color: 'from-blue-400/20 to-blue-600/20' },
            { title: 'State', desc: 'Manejo de estado local', color: 'from-purple-400/20 to-purple-600/20' },
            { title: 'Hooks', desc: 'Funcionalidades avanzadas', color: 'from-slate-400/20 to-slate-600/20' },
            { title: 'Lifecycle', desc: 'Ciclo de vida de componentes', color: 'from-blue-400/20 to-purple-600/20' },
            { title: 'Virtual DOM', desc: 'OptimizaciÃ³n de renderizado', color: 'from-purple-400/20 to-slate-600/20' },
            { title: 'Redux', desc: 'Estado global', color: 'from-slate-400/20 to-blue-600/20' }
          ].map((item, index) => (
            <div key={index} className={`bg-gradient-to-br ${item.color} backdrop-blur-sm p-8 rounded-2xl border border-white/20 float-card`}>
              <h3 className="font-bold text-2xl mb-3">{item.title}</h3>
              <p className="opacity-90">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="bg-white p-8 rounded-3xl shadow-xl float-card border border-slate-200">
          <h3 className="text-2xl font-semibold mb-8 text-gradient">Estado de la AplicaciÃ³n</h3>
          <div className="grid grid-cols-2 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
                {state.counter}
              </div>
              <p className="text-slate-600 font-medium">Contador Global</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-slate-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-4 mx-auto">
                {state.tasks.length}
              </div>
              <p className="text-slate-600 font-medium">Total Tareas</p>
            </div>
          </div>
          <div className="mt-8 p-6 bg-gradient-to-r from-slate-50 to-blue-50 rounded-2xl">
            <p className="text-slate-700">
              <span className="font-semibold">Usuario:</span> {state.user.name}
            </p>
            <p className="text-slate-700">
              <span className="font-semibold">Email:</span> {state.user.email}
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-slate-600 p-8 rounded-3xl shadow-xl text-white">
          <h3 className="text-2xl font-semibold mb-6">Comenzar ExploraciÃ³n</h3>
          <p className="mb-8 opacity-90 text-lg">
            Navega por las secciones para explorar cada concepto con ejemplos interactivos.
          </p>
          <div className="space-y-4">
            {[
              'Ejemplos interactivos en cada secciÃ³n',
              'Juegos educativos personalizados',
              'Estado compartido entre pÃ¡ginas'
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-3 h-3 bg-white rounded-full pulse-ring"></div>
                <span className="text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PropsPage = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Ana GarcÃ­a', role: 'Frontend Dev', level: 'Senior', isActive: true },
    { id: 2, name: 'Carlos LÃ³pez', role: 'Backend Dev', level: 'Mid', isActive: false },
    { id: 3, name: 'MarÃ­a RodrÃ­guez', role: 'Fullstack Dev', level: 'Junior', isActive: true }
  ]);

  const [gameScore, setGameScore] = useState(0);
  const [selectedProps, setSelectedProps] = useState([]);
  const [currentChallenge, setCurrentChallenge] = useState(0);

  const challenges = [
    {
      question: "Â¿QuÃ© prop determina si un usuario estÃ¡ activo?",
      options: ["name", "isActive", "role", "level"],
      correct: "isActive"
    },
    {
      question: "Â¿CuÃ¡l es el prop que indica la experiencia?",
      options: ["role", "name", "level", "id"],
      correct: "level"
    },
    {
      question: "Â¿QuÃ© prop es Ãºnico para cada usuario?",
      options: ["name", "role", "level", "id"],
      correct: "id"
    }
  ];

  const UserCard = ({ name, role, level, isActive, onToggle, onClick, isSelected }) => (
    <div 
      className={`bg-white p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer float-card ${
        isSelected ? 'border-blue-500 shadow-lg shadow-blue-500/20' : 'border-slate-200'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-slate-800">{name}</h3>
          <p className="text-slate-600">{role}</p>
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
            level === 'Senior' ? 'bg-purple-100 text-purple-700' :
            level === 'Mid' ? 'bg-blue-100 text-blue-700' :
            'bg-slate-100 text-slate-700'
          }`}>
            {level}
          </span>
        </div>
        
        <div className="text-right space-y-3">
          <div className={`w-4 h-4 rounded-full ${isActive ? 'bg-green-500 pulse-ring' : 'bg-slate-400'}`}></div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              isActive 
                ? 'bg-red-500 text-white hover:bg-red-600' 
                : 'bg-green-500 text-white hover:bg-green-600'
            }`}
          >
            {isActive ? 'Desactivar' : 'Activar'}
          </button>
        </div>
      </div>
    </div>
  );

  const checkAnswer = (answer) => {
    if (answer === challenges[currentChallenge].correct) {
      setGameScore(prev => prev + 10);
      if (currentChallenge < challenges.length - 1) {
        setCurrentChallenge(prev => prev + 1);
      } else {
        setCurrentChallenge(0);
      }
    }
  };

  return (
    <div className="space-y-8 slide-up">
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-6">Props en React</h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl">
          Las props permiten pasar datos desde componentes padre a componentes hijo de manera unidireccional e inmutable.
        </p>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-semibold text-xl mb-4">CaracterÃ­sticas</h3>
            <div className="space-y-3">
              {[
                'Solo lectura (immutable)',
                'Flujo unidireccional',
                'Cualquier tipo de dato',
                'ValidaciÃ³n con PropTypes'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-semibold text-xl mb-4">Casos de Uso</h3>
            <div className="space-y-3">
              {[
                'ConfiguraciÃ³n de componentes',
                'Callbacks para eventos',
                'Datos del estado padre',
                'Estilos dinÃ¡micos'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-2xl font-semibold text-gradient">Componentes con Props</h3>
          {users.map(user => (
            <UserCard
              key={user.id}
              {...user}
              isSelected={selectedProps.includes(user.id)}
              onClick={() => {
                setSelectedProps(prev => 
                  prev.includes(user.id) 
                    ? prev.filter(id => id !== user.id)
                    : [...prev, user.id]
                );
              }}
              onToggle={() => {
                setUsers(users.map(u => 
                  u.id === user.id ? { ...u, isActive: !u.isActive } : u
                ));
              }}
            />
          ))}
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
          <h3 className="text-xl font-semibold mb-6 text-gradient">Quiz de Props</h3>
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{gameScore}</div>
              <p className="text-slate-600">PuntuaciÃ³n</p>
            </div>
            
            <div className="space-y-4">
              <p className="font-medium text-slate-800">{challenges[currentChallenge].question}</p>
              <div className="grid gap-2">
                {challenges[currentChallenge].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => checkAnswer(option)}
                    className="p-3 text-left bg-slate-50 hover:bg-blue-50 rounded-xl transition-all duration-200 border border-slate-200 hover:border-blue-300"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StatePage = () => {
  const [inventory, setInventory] = useState([
    { id: 1, name: 'React Book', quantity: 5, price: 29.99 },
    { id: 2, name: 'JavaScript Guide', quantity: 3, price: 34.99 },
    { id: 3, name: 'CSS Mastery', quantity: 7, price: 24.99 }
  ]);
  const [budget, setBudget] = useState(1000);
  const [cart, setCart] = useState([]);
  const [gameScore, setGameScore] = useState(0);

  const buyItem = (item) => {
    if (budget >= item.price && item.quantity > 0) {
      setBudget(prev => prev - item.price);
      setInventory(prev => prev.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
      ));
      setCart(prev => {
        const existing = prev.find(c => c.id === item.id);
        if (existing) {
          return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
        }
        return [...prev, { ...item, quantity: 1 }];
      });
      setGameScore(prev => prev + 10);
    }
  };

  const restockItem = (id) => {
    setInventory(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 5 } : item
    ));
  };

  const StateVisualization = () => (
    <div className="bg-slate-50 p-6 rounded-2xl">
      <h4 className="font-semibold mb-4 text-slate-800">Estado del Juego</h4>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span>Presupuesto:</span>
          <span className="font-mono font-bold text-green-600">${budget.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Items en stock:</span>
          <span className="font-mono">{inventory.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div className="flex justify-between">
          <span>Items en carrito:</span>
          <span className="font-mono">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
        </div>
        <div className="flex justify-between">
          <span>PuntuaciÃ³n:</span>
          <span className="font-mono font-bold text-purple-600">{gameScore}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 slide-up">
      <div className="bg-gradient-to-br from-purple-500 to-slate-700 p-8 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-6">State Management</h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl">
          El estado permite que los componentes mantengan y actualicen informaciÃ³n que cambia con el tiempo.
        </p>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-semibold text-xl mb-4">CaracterÃ­sticas</h3>
            <div className="space-y-3">
              {[
                'Mutable y reactivo',
                'Trigger de re-renders',
                'AsÃ­ncrono por naturaleza',
                'Local al componente'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-effect p-6 rounded-2xl">
            <h3 className="font-semibold text-xl mb-4">Reglas</h3>
            <div className="space-y-3">
              {[
                'No mutar directamente',
                'Usar setState siempre',
                'Mantener inmutabilidad',
                'Inicializar correctamente'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
            <h3 className="text-2xl font-semibent text-gradient mb-8">Tienda Virtual - Estado en AcciÃ³n</h3>
            
            <div className="grid gap-6 md:grid-cols-2">
              {inventory.map(item => (
                <div key={item.id} className="border border-slate-200 rounded-2xl p-6 float-card">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-lg text-slate-800">{item.name}</h4>
                      <p className="text-2xl font-bold text-blue-600">${item.price}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        item.quantity > 5 ? 'bg-green-100 text-green-700' :
                        item.quantity > 0 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        Stock: {item.quantity}
                      </span>
                      
                      <div className="flex gap-2">
                        <button
                          onClick={() => buyItem(item)}
                          disabled={budget < item.price || item.quantity === 0}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                        >
                          Comprar
                        </button>
                        <button
                          onClick={() => restockItem(item.id)}
                          className="px-4 py-2 bg-slate-500 text-white rounded-xl hover:bg-slate-600 transition-colors"
                        >
                          +5
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {cart.length > 0 && (
              <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl">
                <h4 className="font-semibold mb-4 text-slate-800">Carrito de Compras</h4>
                <div className="space-y-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                      <span>{item.name} x{item.quantity}</span>
                      <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <StateVisualization />
          
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
            <h4 className="font-semibold mb-4 text-gradient">Controladores de Estado</h4>
            <div className="space-y-3">
              <button
                onClick={() => setBudget(1000)}
                className="w-full px-4 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition-colors"
              >
                Resetear Presupuesto
              </button>
              <button
                onClick={() => setCart([])}
                className="w-full px-4 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
              >
                Vaciar Carrito
              </button>
              <button
                onClick={() => setGameScore(0)}
                className="w-full px-4 py-3 bg-slate-500 text-white rounded-xl hover:bg-slate-600 transition-colors"
              >
                Reset Score
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const HooksPage = () => {
  const { state, dispatch } = useAppContext();
  const memoryGame = useMemoryGame();
  const [selectedHook, setSelectedHook] = useState('memory');
  const [hookQuizScore, setHookQuizScore] = useState(0);
  const [currentQuiz, setCurrentQuiz] = useState(0);

  const quizQuestions = [
    {
      question: "Â¿CuÃ¡l hook se usa para efectos secundarios?",
      options: ["useState", "useEffect", "useContext", "useMemo"],
      correct: "useEffect"
    },
    {
      question: "Â¿QuÃ© hook optimiza cÃ¡lculos costosos?",
      options: ["useCallback", "useState", "useMemo", "useEffect"],
      correct: "useMemo"
    },
    {
      question: "Â¿CuÃ¡l hook memoiza funciones?",
      options: ["useMemo", "useCallback", "useState", "useRef"],
      correct: "useCallback"
    }
  ];

  const MemoryGameCard = ({ card, isFlipped, isMatched, onClick }) => (
    <div
      onClick={() => onClick(card.id)}
      className={`aspect-square rounded-xl cursor-pointer transition-all duration-300 flex items-center justify-center text-sm font-bold ${
        isFlipped || isMatched
          ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white transform scale-105'
          : 'bg-slate-200 hover:bg-slate-300'
      }`}
    >
      {(isFlipped || isMatched) ? card.value : '?'}
    </div>
  );

  const HookPerformanceDemo = () => {
    const [count, setCount] = useState(0);
    const [items, setItems] = useState(['React', 'Vue', 'Angular']);
    const [filter, setFilter] = useState('');

    const expensiveValue = useMemo(() => {
      console.log('Calculando...');
      return count * 1000;
    }, [count]);

    const filteredItems = useMemo(() => {
      console.log('Filtrando...');
      return items.filter(item => item.toLowerCase().includes(filter.toLowerCase()));
    }, [items, filter]);

    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-800">useMemo Demo</h4>
            <div className="flex gap-2">
              <button
                onClick={() => setCount(prev => prev + 1)}
                className="px-4 py-2 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
              >
                Count: {count}
              </button>
              <div className="px-4 py-2 bg-slate-100 rounded-xl">
                Expensive: {expensiveValue}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold text-slate-800">Filtro Optimizado</h4>
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filtrar..."
              className="w-full p-3 border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {filteredItems.map((item, index) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 slide-up">
      <div className="bg-gradient-to-br from-slate-700 to-purple-600 p-8 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-6">React Hooks</h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl">
          Los Hooks permiten usar estado y otras caracterÃ­sticas de React en componentes funcionales de manera elegante y reutilizable.
        </p>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
        <div className="flex gap-4 mb-8 overflow-x-auto">
          {[
            { id: 'memory', name: 'Memory Game' },
            { id: 'performance', name: 'Performance Demo' },
            { id: 'quiz', name: 'Hook Quiz' }
          ].map(demo => (
            <button
              key={demo.id}
              onClick={() => setSelectedHook(demo.id)}
              className={`px-6 py-3 rounded-xl transition-all duration-200 whitespace-nowrap ${
                selectedHook === demo.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {demo.name}
            </button>
          ))}
        </div>

        {selectedHook === 'memory' && (
          <div className="fade-in-fast">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-semibold text-gradient">Memory Game - Hook Challenge</h3>
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{memoryGame.moves}</div>
                  <p className="text-sm text-slate-600">Movimientos</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{memoryGame.matched.length / 2}</div>
                  <p className="text-sm text-slate-600">Pares</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 max-w-lg mx-auto mb-6">
              {memoryGame.cards.map(card => (
                <MemoryGameCard
                  key={card.id}
                  card={card}
                  isFlipped={memoryGame.flipped.includes(card.id)}
                  isMatched={memoryGame.matched.includes(card.id)}
                  onClick={memoryGame.flipCard}
                />
              ))}
            </div>

            {memoryGame.gameWon && (
              <div className="text-center p-6 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl">
                <h4 className="text-2xl font-bold text-green-700 mb-2">Juego Completado!</h4>
                <p className="text-slate-600">Completaste el juego en {memoryGame.moves} movimientos</p>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={memoryGame.initializeGame}
                className="px-8 py-3 bg-gradient-to-r from-slate-500 to-slate-600 text-white rounded-xl hover:from-slate-600 hover:to-slate-700 transition-all duration-200"
              >
                Nuevo Juego
              </button>
            </div>
          </div>
        )}

        {selectedHook === 'performance' && (
          <div className="fade-in-fast">
            <h3 className="text-2xl font-semibold text-gradient mb-6">Performance Optimization</h3>
            <HookPerformanceDemo />
          </div>
        )}

        {selectedHook === 'quiz' && (
          <div className="fade-in-fast">
            <h3 className="text-2xl font-semibold text-gradient mb-6">Hook Knowledge Quiz</h3>
            <div className="max-w-lg mx-auto space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">{hookQuizScore}</div>
                <p className="text-slate-600">PuntuaciÃ³n</p>
              </div>
              
              <div className="space-y-4">
                <p className="font-medium text-slate-800 text-lg">{quizQuestions[currentQuiz].question}</p>
                <div className="space-y-2">
                  {quizQuestions[currentQuiz].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        if (option === quizQuestions[currentQuiz].correct) {
                          setHookQuizScore(prev => prev + 15);
                        }
                        setCurrentQuiz((prev) => (prev + 1) % quizQuestions.length);
                      }}
                      className="w-full p-4 text-left bg-slate-50 hover:bg-blue-50 rounded-xl transition-all duration-200 border border-slate-200 hover:border-blue-300"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const LifecyclePage = () => {
  const [componentCount, setComponentCount] = useState(0);
  const [logs, setLogs] = useState([]);
  const [activeComponents, setActiveComponents] = useState([]);

  const addLog = (message) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-15), { message, timestamp, id: Date.now() }]);
  };

  const LifecycleComponent = ({ id, onLog, onUnmount }) => {
    const [localState, setLocalState] = useState(0);
    const [phase, setPhase] = useState('mounting');

    useEffect(() => {
      setPhase('mounted');
      onLog(`Component ${id}: Mounted`);
      
      const interval = setInterval(() => {
        setLocalState(prev => prev + 1);
      }, 2000);

      return () => {
        onLog(`Component ${id}: Cleanup executed`);
        clearInterval(interval);
        onUnmount(id);
      };
    }, [id, onLog, onUnmount]);

    useEffect(() => {
      if (phase === 'mounted') {
        onLog(`Component ${id}: Updated (count: ${localState})`);
      }
    }, [localState, id, onLog, phase]);

    return (
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-200 float-card">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-slate-800">Component #{id}</h4>
          <div className={`w-3 h-3 rounded-full ${
            phase === 'mounting' ? 'bg-yellow-500' : 'bg-green-500 pulse-ring'
          }`}></div>
        </div>
        <div className="space-y-2">
          <p className="text-slate-600">Estado local: {localState}</p>
          <p className="text-sm text-slate-500">Fase: {phase}</p>
        </div>
      </div>
    );
  };

  const createComponent = () => {
    const newId = Date.now();
    setActiveComponents(prev => [...prev, newId]);
    setComponentCount(prev => prev + 1);
    addLog(`New component created: ${newId}`);
  };

  const destroyComponent = (id) => {
    setActiveComponents(prev => prev.filter(compId => compId !== id));
    addLog(`Component destroyed: ${id}`);
  };

  return (
    <div className="space-y-8 slide-up">
      <div className="bg-gradient-to-br from-blue-600 to-slate-800 p-8 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-6">Component Lifecycle</h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl">
          Observa el ciclo de vida de los componentes: montaje, actualizaciÃ³n y desmontaje en tiempo real.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-semibent text-gradient">Lifecycle Simulator</h3>
              <div className="flex gap-4">
                <button
                  onClick={createComponent}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                >
                  Crear Componente
                </button>
                <button
                  onClick={() => setActiveComponents([])}
                  className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
                >
                  Destruir Todos
                </button>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {activeComponents.map(id => (
                <LifecycleComponent
                  key={id}
                  id={id}
                  onLog={addLog}
                  onUnmount={destroyComponent}
                />
              ))}
              
              {activeComponents.length === 0 && (
                <div className="col-span-full text-center py-12 text-slate-500">
                  <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                    ?
                  </div>
                  <p className="text-xl">No hay componentes activos</p>
                  <p>Crea uno para ver su ciclo de vida</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
            <h4 className="font-semibold mb-4 text-gradient">EstadÃ­sticas</h4>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span>Componentes creados:</span>
                <span className="font-bold text-blue-600">{componentCount}</span>
              </div>
              <div className="flex justify-between">
                <span>Actualmente activos:</span>
                <span className="font-bold text-purple-600">{activeComponents.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Total logs:</span>
                <span className="font-bold text-slate-600">{logs.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gradient">Event Log</h4>
              <button
                onClick={() => setLogs([])}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
              >
                Clear
              </button>
            </div>
            <div className="bg-slate-900 text-green-400 p-4 rounded-xl max-h-60 overflow-y-auto">
              {logs.length === 0 ? (
                <div className="text-slate-500 text-center py-4">
                  No hay eventos aÃºn
                </div>
              ) : (
                <div className="space-y-1 text-sm font-mono">
                  {logs.slice(-10).reverse().map(log => (
                    <div key={log.id}>
                      <span className="text-slate-400">[{log.timestamp}]</span> {log.message}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const VirtualDOMPage = () => {
  const [elements, setElements] = useState([
    { id: 1, name: 'Header', type: 'div', rendered: true },
    { id: 2, name: 'Navigation', type: 'nav', rendered: true },
    { id: 3, name: 'Content', type: 'main', rendered: true }
  ]);
  const [operations, setOperations] = useState(0);
  const [optimizedOps, setOptimizedOps] = useState(0);
  const [simulationSpeed, setSimulationSpeed] = useState(1);

  const simulateUpdate = () => {
    const newElements = elements.map(el => ({
      ...el,
      lastUpdate: Date.now(),
      rendered: true
    }));
    setElements(newElements);
    setOperations(prev => prev + elements.length); // DOM tradicional
    setOptimizedOps(prev => prev + 1); // Virtual DOM (solo diff)
  };

  const addElement = () => {
    const types = ['div', 'section', 'article', 'aside'];
    const newElement = {
      id: Date.now(),
      name: `Element ${elements.length + 1}`,
      type: types[Math.floor(Math.random() * types.length)],
      rendered: true,
      lastUpdate: Date.now()
    };
    setElements([...elements, newElement]);
  };

  const removeElement = (id) => {
    setElements(elements.filter(el => el.id !== id));
  };

  const DOMComparison = () => (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="p-6 bg-red-50 border-2 border-red-200 rounded-2xl">
        <h4 className="font-semibold text-red-700 mb-4">DOM Tradicional</h4>
        <div className="space-y-3">
          {elements.map(el => (
            <div key={`traditional-${el.id}`} className="p-3 bg-red-100 rounded-lg animate-pulse">
              <span className="text-sm font-mono">Re-render: {el.name}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <div className="text-2xl font-bold text-red-600">{operations}</div>
          <p className="text-sm text-red-600">Operaciones totales</p>
        </div>
      </div>
      
      <div className="p-6 bg-green-50 border-2 border-green-200 rounded-2xl">
        <h4 className="font-semibold text-green-700 mb-4">Virtual DOM (React)</h4>
        <div className="space-y-3">
          {elements.slice(0, 1).map(el => (
            <div key={`optimized-${el.id}`} className="p-3 bg-green-100 rounded-lg">
              <span className="text-sm font-mono">Diff optimizado</span>
            </div>
          ))}
          <div className="text-center text-green-600 text-sm">Solo elementos modificados</div>
        </div>
        <div className="mt-4 text-center">
          <div className="text-2xl font-bold text-green-600">{optimizedOps}</div>
          <p className="text-sm text-green-600">Operaciones optimizadas</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 slide-up">
      <div className="bg-gradient-to-br from-slate-600 to-blue-700 p-8 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-6">Virtual DOM</h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl">
          El Virtual DOM es una representaciÃ³n en memoria que React usa para optimizar actualizaciones mediante diffing inteligente.
        </p>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <h3 className="text-2xl font-semibent text-gradient mb-8">Simulador de Rendimiento</h3>
        
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-3">
            <div className="flex gap-4 mb-8">
              <button 
                onClick={addElement}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
              >
                Agregar Elemento
              </button>
              <button 
                onClick={simulateUpdate}
                className="px-6 py-3 bg-gradient-to-r from-purple-500 to-slate-600 text-white rounded-xl hover:from-purple-600 hover:to-slate-700 transition-all duration-200"
              >
                Simular Update
              </button>
              <button 
                onClick={() => setElements([])}
                className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
              >
                Limpiar
              </button>
            </div>

            <DOMComparison />
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-2xl">
              <h4 className="font-semibold mb-4 text-slate-800">MÃ©tricas</h4>
              <div className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{elements.length}</div>
                  <p className="text-sm text-slate-600">Elementos</p>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{((optimizedOps / Math.max(operations, 1)) * 100).toFixed(1)}%</div>
                  <p className="text-sm text-slate-600">Eficiencia</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReduxPage = () => {
  const { state, dispatch } = useAppContext();
  const [newTask, setNewTask] = useState('');
  const [actionHistory, setActionHistory] = useState([]);
  const [selectedAction, setSelectedAction] = useState(null);

  const dispatchWithHistory = (action) => {
    dispatch(action);
    const historyEntry = {
      ...action,
      timestamp: new Date().toLocaleTimeString(),
      id: Date.now()
    };
    setActionHistory(prev => [...prev.slice(-20), historyEntry]);
  };

  const ActionButton = ({ action, label, color, disabled = false }) => (
    <button
      onClick={() => dispatchWithHistory(action)}
      disabled={disabled}
      className={`px-6 py-3 rounded-xl transition-all duration-200 font-medium ${color} ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="space-y-8 slide-up">
      <div className="bg-gradient-to-br from-purple-600 to-slate-800 p-8 rounded-3xl text-white shadow-2xl">
        <h2 className="text-4xl font-bold mb-6">Redux Pattern</h2>
        <p className="text-xl opacity-90 mb-8 max-w-3xl">
          Manejo de estado global predecible usando useReducer y Context API para crear un store centralizado.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
            <h3 className="text-2xl font-semibold mb-6 text-gradient">Action Dispatcher</h3>
            
            <div className="space-y-6">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="Nueva tarea..."
                  className="flex-1 p-4 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                  onKeyPress={(e) => e.key === 'Enter' && newTask.trim() && dispatchWithHistory({ type: 'ADD_TASK', payload: newTask }) && setNewTask('')}
                />
                <button
                  onClick={() => {
                    if (newTask.trim()) {
                      dispatchWithHistory({ type: 'ADD_TASK', payload: newTask });
                      setNewTask('');
                    }
                  }}
                  disabled={!newTask.trim()}
                  className="px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 transition-all duration-200"
                >
                  Add Task
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <ActionButton
                  action={{ type: 'INCREMENT_COUNTER' }}
                  label="Increment"
                  color="bg-blue-500 text-white hover:bg-blue-600"
                />
                <ActionButton
                  action={{ type: 'DECREMENT_COUNTER' }}
                  label="Decrement"
                  color="bg-purple-500 text-white hover:bg-purple-600"
                />
                <ActionButton
                  action={{ type: 'CLEAR_TASKS' }}
                  label="Clear Tasks"
                  color="bg-red-500 text-white hover:bg-red-600"
                  disabled={state.tasks.length === 0}
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
            <h3 className="text-xl font-semibent text-gradient mb-6">Global Store State</h3>
            
            <div className="space-y-4">
              {state.tasks.map(task => (
                <div 
                  key={task.id}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    task.completed 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium ${task.completed ? 'line-through text-green-700' : 'text-blue-700'}`}>
                      {task.text}
                    </span>
                    <button
                      onClick={() => dispatchWithHistory({ type: 'TOGGLE_TASK', payload: task.id })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        task.completed 
                          ? 'bg-slate-500 text-white hover:bg-slate-600' 
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}
                    >
                      {task.completed ? 'Undo' : 'Complete'}
                    </button>
                  </div>
                </div>
              ))}
              
              {state.tasks.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                    +
                  </div>
                  <p className="text-lg">No hay tareas en el store</p>
                  <p>Agrega una usando el dispatcher</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
            <h4 className="font-semibold mb-4 text-gradient">Store Stats</h4>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{state.counter}</div>
                <p className="text-sm text-slate-600">Counter</p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-xl font-bold text-purple-600">{state.tasks.length}</div>
                  <p className="text-xs text-slate-600">Total</p>
                </div>
                <div>
                  <div className="text-xl font-bold text-green-600">{state.tasks.filter(t => t.completed).length}</div>
                  <p className="text-xs text-slate-600">Done</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gradient">Action History</h4>
              <button
                onClick={() => setActionHistory([])}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
              >
                Clear
              </button>
            </div>
            
            <div className="max-h-80 overflow-y-auto space-y-2">
              {actionHistory.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <p>No hay acciones aÃºn</p>
                </div>
              ) : (
                actionHistory.slice(-8).reverse().map(action => (
                  <div 
                    key={action.id} 
                    className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                      selectedAction === action.id 
                        ? 'bg-blue-50 border-blue-300' 
                        : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                    }`}
                    onClick={() => setSelectedAction(selectedAction === action.id ? null : action.id)}
                  >
                    <div className="flex items-center justify-between">
                      <code className="text-sm font-mono text-blue-600 font-semibold">
                        {action.type}
                      </code>
                      <span className="text-xs text-slate-500">{action.timestamp}</span>
                    </div>
                    {selectedAction === action.id && action.payload && (
                      <div className="mt-2 text-xs text-slate-600">
                        <span className="font-medium">Payload:</span> {JSON.stringify(action.payload)}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200">
        <h3 className="text-2xl font-semibent text-gradient mb-8">Redux Flow Visualization</h3>
        <div className="grid gap-6 md:grid-cols-4">
          {[
            { step: '1', title: 'Action', desc: 'Usuario dispatch', icon: 'A', color: 'from-blue-500 to-blue-600' },
            { step: '2', title: 'Reducer', desc: 'Procesa acciÃ³n', icon: 'R', color: 'from-purple-500 to-purple-600' },
            { step: '3', title: 'Store', desc: 'Actualiza estado', icon: 'S', color: 'from-slate-500 to-slate-600' },
            { step: '4', title: 'Re-render', desc: 'UI se actualiza', icon: 'U', color: 'from-blue-500 to-purple-600' }
          ].map((step, index) => (
            <div key={index} className="text-center float-card">
              <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4`}>
                {step.icon}
              </div>
              <h4 className="font-semibold text-slate-800 mb-2">{step.step}. {step.title}</h4>
              <p className="text-sm text-slate-600">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const { state } = useAppContext();

  const renderCurrentPage = () => {
    switch (state.currentPage) {
      case 'inicio': return <InicioPage />;
      case 'props': return <PropsPage />;
      case 'state': return <StatePage />;
      case 'lifecycle': return <LifecyclePage />;
      case 'hooks': return <HooksPage />;
      case 'virtualdom': return <VirtualDOMPage />;
      case 'redux': return <ReduxPage />;
      default: return <InicioPage />;
    }
  };

  const getPageInfo = () => {
    const pages = {
      inicio: { title: 'Inicio', subtitle: 'Plataforma de aprendizaje interactivo' },
      props: { title: 'Props', subtitle: 'ComunicaciÃ³n entre componentes' },
      state: { title: 'State', subtitle: 'Manejo del estado interno' },
      lifecycle: { title: 'Lifecycle', subtitle: 'Ciclo de vida de componentes' },
      hooks: { title: 'Hooks', subtitle: 'Funcionalidades avanzadas de React' },
      virtualdom: { title: 'Virtual DOM', subtitle: 'OptimizaciÃ³n y algoritmo de diffing' },
      redux: { title: 'Redux', subtitle: 'Estado global con useReducer y Context' }
    };
    return pages[state.currentPage] || pages.inicio;
  };

  const pageInfo = getPageInfo();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <GlobalStyles />
      <Header 
        title={pageInfo.title} 
        subtitle={pageInfo.subtitle}
        showUser={state.currentPage === 'inicio' || state.currentPage === 'redux'}
      />
      <Navigation />
      <main className="max-w-7xl mx-auto p-6">
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  );
};

// Root Component with Provider
export default function ReactConceptsApp() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}