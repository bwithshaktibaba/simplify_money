import React from 'react';
import { Phone, LogIn, UserPlus } from 'lucide-react';

const Header = () => {
  const phonePeGradient = {
    background: 'linear-gradient(135deg, #6739b7 0%, #5f259f 100%)',
  };

  return (
    <header style={phonePeGradient} className="text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-white p-1.5 rounded-xl">
            <div className="w-6 h-6 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-white text-xs">SM</div>
          </div>
          <span className="text-xl font-bold tracking-tight">Simplify Money</span>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="hover:text-purple-200 transition-colors font-medium">Home</a>
          <a href="#" className="hover:text-purple-200 transition-colors font-medium">Prices</a>
          <a href="#" className="hover:text-purple-200 transition-colors font-medium">About</a>
        </nav>

        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-1 px-3 py-1.5 rounded-full hover:bg-white/10 transition-all text-sm font-medium">
            <Phone size={16} />
            <span>Contact</span>
          </button>
          <div className="h-6 w-[1px] bg-white/20"></div>
          <button className="flex items-center space-x-1 px-3 py-1.5 rounded-full hover:bg-white/10 transition-all text-sm font-medium">
            <LogIn size={16} />
            <span>Login</span>
          </button>
          <button className="bg-white text-purple-700 px-4 py-1.5 rounded-full font-bold text-sm hover:bg-purple-50 transition-all shadow-md">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
