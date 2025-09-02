import React from 'react';
import { Calendar, Target, Zap, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600 min-h-screen flex items-center pt-20">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
      
      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text content */}
          <div className="text-white">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              AI-Powered Lead Machine:{' '}
              <span className="text-green-400">🔥 1000+ Hot Exclusive Leads</span>{' '}
              in 90 Days 📅
            </h1>
            
            <p className="text-xl sm:text-2xl text-blue-100 mb-8 leading-relaxed">
              Stop cold calling forever. Our AI finds hot prospects, nurtures them automatically, and books appointments directly to your calendar — <strong>CRM-ready</strong> and exclusive to you.
            </p>

            {/* Quick benefits */}
            <div className="flex flex-wrap gap-6 mb-10">
              <div className="flex items-center space-x-2">
                <Target className="h-5 w-5 text-green-400" />
                <span className="text-blue-100">Hot & Exclusive</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-green-400" />
                <span className="text-blue-100">AI Auto-Books</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-green-400" />
                <span className="text-blue-100">CRM-Ready</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-green-400 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2 group"
              >
                <span>Book AI Demo - See Live Results</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              <a 
                href="/demo"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-blue-900 transition-all duration-300 text-center"
              >
                Watch Demo Video
              </a>
            </div>
          </div>

          {/* Right column - Hero image */}
          <div className="hidden lg:block">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AI-powered lead generation dashboard showing automated lead flow and calendar bookings"
                className="rounded-lg shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full font-bold shadow-lg animate-pulse">
                🔥 1000+ Hot Leads/90 Days
              </div>
              <div className="absolute -bottom-4 -left-4 bg-yellow-400 text-slate-900 px-4 py-2 rounded-full font-bold shadow-lg">
                📅 AI Auto-Books
              </div>
            </div>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-12 border-t border-blue-600/30">
          <p className="text-center text-blue-200 mb-8 text-lg">Trusted by 500+ Insurance Professionals Generating $50M+ in Sales</p>
          <div className="flex justify-center items-center space-x-12 text-blue-300">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">1000+</div>
              <div className="text-sm">Hot Leads/90 Days</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">95%</div>
              <div className="text-sm">AI Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-400">5x</div>
              <div className="text-sm">Higher ROI</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;