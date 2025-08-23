import React from 'react';
import { useAppContext } from './AppContext';

const Header = ({ title, subtitle, showUser = true }) => {
  const { state } = useAppContext();
  
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 shadow-lg">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">{title}</h1>
        <p className="text-blue-100 mb-3">{subtitle}</p>
        {showUser && (
          <div className="text-sm">
            👤 Bienvenido, <span className="font-semibold">{state.user.name}</span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;