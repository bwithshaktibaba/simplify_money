import React from 'react';
import MetalCard from '../components/Metal_card';
import metalData from '../Metal_data.json';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-slate-50 -z-10"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50 -z-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 leading-tight">
              Invest in <span className="text-purple-600">Precious Metals</span> <br />
              with Confidence.
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
              Get real-time market data for Gold, Silver, and more. 
              Simplify your investment journey with our premium insights and analytics.
            </p>
            <div className="flex flex-col sm:row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="px-8 py-4 bg-purple-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-purple-700 hover:shadow-purple-200 transition-all">
                Get Started Now
              </button>
              <button className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-100 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all">
                View All Markets
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Prices Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Live Prices</h2>
            <p className="text-gray-500 font-medium">Updated every few seconds</p>
          </div>
          <button className="text-purple-600 font-bold hover:underline">View History</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metalData.map((metal) => (
            <MetalCard key={metal.id} metal={metal} />
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-slate-900 text-white py-16 my-16 rounded-[40px] max-w-7xl mx-auto mx-4 px-8 flex flex-col md:row items-center justify-between">
        <div className="max-w-xl mb-8 md:mb-0">
          <h2 className="text-3xl font-bold mb-4">Trusted by 2M+ Investors</h2>
          <p className="text-slate-400">Join the community of smart investors who use Simplify Money to track their portfolios and stay ahead of the market.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-purple-400">$10B+</div>
            <div className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-1">Managed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-purple-400">99.9%</div>
            <div className="text-sm text-slate-500 font-medium uppercase tracking-widest mt-1">Uptime</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
