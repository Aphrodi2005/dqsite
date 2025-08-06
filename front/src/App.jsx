import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './components/Header/Header.jsx';
import Footer from './components/Footer/Footer.jsx';
import './App.css';

function App() {
  
  const { pathname } = useLocation();

  
  useEffect(() => {
    
    window.scrollTo(0, 0);
  }, [pathname]); 

  return (
    <div className="App">
      <Header />
      <main style={{ paddingTop: '100px' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default App;