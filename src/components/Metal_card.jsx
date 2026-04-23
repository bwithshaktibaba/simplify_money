import React from 'react';
import { TrendingUp, TrendingDown, Coins, CircleDot, Shield, Gem } from 'lucide-react';
import { motion } from 'framer-motion';

const getIcon = (name) => {
  switch (name.toLowerCase()) {
    case 'gold': return <Coins className="text-yellow-500" />;
    case 'silver': return <CircleDot className="text-slate-400" />;
    case 'platinum': return <Shield className="text-blue-400" />;
    case 'palladium': return <Gem className="text-purple-400" />;
    default: return <Coins />;
  }
};

const getColor = (name) => {
  switch (name.toLowerCase()) {
    case 'gold': return 'bg-yellow-50 border-yellow-200';
    case 'silver': return 'bg-slate-50 border-slate-200';
    case 'platinum': return 'bg-blue-50 border-blue-200';
    case 'palladium': return 'bg-purple-50 border-purple-200';
    default: return 'bg-gray-50 border-gray-200';
  }
};

const MetalCard = ({ metal }) => {
  const isUp = metal.type === 'up';

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`p-6 rounded-3xl border shadow-sm transition-all hover:shadow-md ${getColor(metal.name)}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-white rounded-2xl shadow-sm">
          {getIcon(metal.name)}
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 ${
          isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{metal.change}</span>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-bold text-gray-800">{metal.name}</h3>
        <p className="text-xs text-gray-500 font-medium tracking-wider">{metal.symbol} / USD</p>
      </div>

      <div className="mt-6">
        <span className="text-2xl font-black text-gray-900">${metal.price}</span>
        <p className="text-xs text-gray-400 mt-1">{metal.description}</p>
      </div>
      
      <button className="w-full mt-6 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50 transition-all">
        View Details
      </button>
    </motion.div>
  );
};

export default MetalCard;
