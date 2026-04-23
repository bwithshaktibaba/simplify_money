import React from 'react';
import { Globe, MessageSquare, Share2, Shield, Mail, PhoneCall } from 'lucide-react';

const Footer = () => {
  const phonePeGradient = {
    background: 'linear-gradient(135deg, #5f259f 0%, #4a1d7c 100%)',
  };

  return (
    <footer style={phonePeGradient} className="text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-bold mb-4">Simplify Money</h3>
            <p className="text-purple-200 text-sm leading-relaxed">
              Making financial insights accessible and beautiful. Track your precious metals and investments in real-time with ease.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-purple-200 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Market Trends</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gold Rates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Silver Rates</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-purple-200 text-sm">
              <li className="flex items-center space-x-2">
                <Mail size={14} />
                <span>support@simplifymoney.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <PhoneCall size={14} />
                <span>+91 1800-000-0000</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                <Globe size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                <Share2 size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                <Shield size={18} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:row items-center justify-between text-xs text-purple-300">
          <p>© 2024 Simplify Money. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
