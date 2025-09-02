import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

const CTABanner: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Ready to Let AI Generate{' '}
            <span className="text-green-400">1000+ Hot Leads in 90 Days?</span>
          </h2>
          
          <p className="text-xl text-blue-100 mb-10 leading-relaxed">
            Stop wasting time on cold calls and shared leads. Our AI finds hot prospects, nurtures them automatically, 
            and books appointments directly to your calendar. See live results in our demo.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a 
              href="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-10 py-5 rounded-lg font-bold text-xl hover:bg-green-400 transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-3 group"
            >
              <span>Book Live AI Demo</span>
              <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
            
            <a 
              href="tel:+15551234567"
              className="border-2 border-white text-white px-10 py-5 rounded-lg font-bold text-xl hover:bg-white hover:text-blue-900 transition-all duration-300 flex items-center space-x-3 group"
            >
              <Phone className="h-6 w-6 group-hover:rotate-12 transition-transform duration-300" />
              <span>Call (555) 123-LEADS</span>
            </a>
          </div>

          {/* Urgency element */}
          <div className="mt-12 p-6 bg-blue-700/50 rounded-xl border border-blue-600">
            <p className="text-blue-100 text-lg">
              <strong className="text-green-400">Limited AI Spots Available:</strong> We only activate our AI system for a select number of agents per market to maintain lead exclusivity. 
              Secure your AI advantage today before your territory is taken.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABanner;