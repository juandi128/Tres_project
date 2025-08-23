import React from 'react';
import { AppProvider } from './Componentes/AppContext';
import Header from './Componentes/Header';
import Navigation from './Componentes/Navigation';
import Footer from './Componentes/Footer';

// Importar todas las pÃ¡ginas
import InicioPage from './Pages/inicio';
import PropsPage from './Pages/props';
import StatePage from './Pages/state';
import LifecyclePage from './Pages/lifecycle';
import HooksPage from './Pages/hooks';
import VirtualDOMPage from './Pages/virtualdom';
import ReduxPage from './Pages/redux';

import { useAppContext } from './Componentes/AppContext';

// Componente principal de la aplicaciÃ³n
const App = () => {
  const { state } = useAppContext();

  const renderCurrentPage = () => {
    switch (state.currentPage) {
      case 'inicio':
        return <InicioPage />;
      case 'props':
        return <PropsPage />;
      case 'state':
        return <StatePage />;
      case 'lifecycle':
        return <LifecyclePage />;
      case 'hooks':
        return <HooksPage />;
      case 'virtualdom':
        return <VirtualDOMPage />;
      case 'redux':
        return <ReduxPage />;
      default:
        return <InicioPage />;
    }
  };

  const getPageInfo = () => {
    const pages = {
      inicio: { title: 'Inicio', subtitle: 'Bienvenido a React Learning' },
      props: { title: 'Props', subtitle: 'Propiedades y paso de datos entre componentes' },
      state: { title: 'State', subtitle: 'Manejo del estado interno de componentes' },
      lifecycle: { title: 'Ciclo de Vida', subtitle: 'Montaje, ActualizaciÃ³n y Desmontaje de componentes' },
      hooks: { title: 'Hooks', subtitle: 'useState, useEffect, useContext y hooks personalizados' },
      virtualdom: { title: 'Virtual DOM', subtitle: 'OptimizaciÃ³n y algoritmo de diffing de React' },
      redux: { title: 'Redux Pattern', subtitle: 'Manejo de estado global con useReducer y Context' }
    };
    return pages[state.currentPage] || pages.inicio;
  };

  const pageInfo = getPageInfo();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        title={pageInfo.title} 
        subtitle={pageInfo.subtitle}
        showUser={state.currentPage === 'inicio' || state.currentPage === 'redux'}
      />
      <Navigation />
      <main className="max-w-6xl mx-auto p-6">
        {renderCurrentPage()}
      </main>
      <Footer />
    </div>
  );
};

// Componente raÃ­z con Provider
export default function ReactConceptsApp() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}