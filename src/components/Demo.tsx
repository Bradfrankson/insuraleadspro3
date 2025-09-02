import React, { useState, useEffect, useRef } from 'react';
import { Play, Calendar, CheckCircle } from 'lucide-react';
import { videos } from '../config/videos';

const Demo: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(console.error);
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  // Load the LeadConnector form embed script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://api.leadconnectorhq.com/js/form_embed.js';
    script.type = 'text/javascript';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup script on component unmount
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <section className="min-h-screen bg-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            <span className="text-yellow-400 block sm:inline">Insurance Agents:</span>{' '}
            <span className="text-yellow-400 block sm:inline">GUARANTEED 🔥 1000+ Exclusive Leads in 90 Days 📅</span>
            <br className="hidden sm:block"/>
            <span className="text-lg sm:text-2xl lg:text-3xl text-slate-300 block mt-2 sm:mt-0">Pre-Qualified • Auto Booked Calendar • Ready to Close</span>
            <br className="hidden sm:block"/>
            <span className="text-xl sm:text-3xl lg:text-4xl block mt-2 sm:mt-0">Stop Chasing Leads - Start Closing Deals</span>
          </h1>
        </div>

        {/* Video Section */}
        <div className="mb-8 sm:mb-12 text-center">
          <div className="max-w-xs sm:max-w-md mx-auto">
            <div className="relative w-full aspect-[3/4] bg-slate-800 rounded-lg sm:rounded-xl overflow-hidden shadow-2xl">
              {/* Actual Video */}
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                controls
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onEnded={() => setIsPlaying(false)}
                playsInline
                preload="metadata"
                src={videos.demo}
              >
                Your browser does not support the video tag.
              </video>
              
              {/* Custom Play Button */}
              {!isPlaying && (
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/50 cursor-pointer"
                  onClick={handlePlayVideo}
                >
                  <div className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 p-3 sm:p-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl">
                    <Play className="h-6 w-6 sm:h-8 sm:w-8 ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Calendar Booking Section */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Book Your Free Demo Now</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto mb-4 sm:mb-6 px-4">
            Schedule your personalized consultation and discover how we can generate 1000+ exclusive leads for your business in 90 days.
          </p>
          <a 
            href="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 text-slate-900 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-bold text-base sm:text-lg hover:bg-yellow-300 transition-colors shadow-lg mb-6 sm:mb-8"
          >
            Book Demo
          </a>
        </div>

        {/* Calendar Widget */}
        <div className="max-w-2xl mx-auto">
          {/* Enhanced Calendar Header */}
          <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white text-center py-6 sm:py-8 rounded-t-xl border-b-4 border-yellow-400">
            <div className="flex items-center justify-center mb-2">
              <Calendar className="h-6 w-6 text-yellow-400 mr-2" />
              <h3 className="text-xl sm:text-2xl font-bold text-white">Book Your Strategy Call</h3>
            </div>
            <p className="text-slate-300 text-sm sm:text-base font-medium mb-1">FREE 30-Minute Consultation</p>
            <p className="text-yellow-400 text-xs sm:text-sm font-semibold tracking-wide">🔥 LIMITED SPOTS AVAILABLE • NO COMMITMENT REQUIRED 📅</p>
          </div>
          
          {/* Calendar Widget Container */}
          <div className="bg-white rounded-b-xl overflow-hidden shadow-2xl border-l-4 border-r-4 border-b-4 border-slate-200">
            <iframe 
              src="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8" 
              style={{
                width: '100%',
                border: 'none',
                overflow: 'hidden',
                minHeight: '480px'
              }}
              scrolling="no" 
              id="wdHiVXd05Jz91Zf6aCB8_1756428886452"
              title="Book Your Strategy Call"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;