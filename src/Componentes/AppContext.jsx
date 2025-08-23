import React, { useReducer, useContext } from 'react';

// Crear el contexto
const AppContext = React.createContext();

// Reducer para manejo de estado global (Redux pattern)
const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_TASK':
      return { 
        ...state, 
        tasks: [...state.tasks, { id: Date.now(), text: action.payload, completed: false }] 
      };
    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task => 
          task.id === action.payload 
            ? { ...task, completed: !task.completed }
            : task
        )
      };
    case 'SET_CURRENT_PAGE':
      return { ...state, currentPage: action.payload };
    case 'INCREMENT_COUNTER':
      return { ...state, counter: state.counter + 1 };
    case 'DECREMENT_COUNTER':
      return { ...state, counter: state.counter - 1 };
    case 'RESET_COUNTER':
      return { ...state, counter: 0 };
    case 'CLEAR_TASKS':
      return { ...state, tasks: [] };
    default:
      return state;
  }
};

// Estado inicial
const initialState = {
  user: { name: 'Usuario React', email: 'usuario@react.com' },
  tasks: [],
  currentPage: 'inicio',
  counter: 0
};

// Provider Component (Redux pattern)
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext debe usarse dentro de AppProvider');
  }
  return context;
};