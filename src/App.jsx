import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './pages/Hero';
import './App.css';

function App() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-purple-100 selection:text-purple-900">
      <Header />
      <main className="flex-grow">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}

export default App;
