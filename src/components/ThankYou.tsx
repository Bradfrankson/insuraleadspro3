import React, { useState, useEffect } from 'react';
import { Play, Calendar, ArrowRight, CheckCircle } from 'lucide-react';
import { videos } from '../config/videos';

const ThankYou: React.FC = () => {
  const [isMainVideoPlaying, setIsMainVideoPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const mainVideoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Component mounted successfully
    setIsLoaded(true);
    console.log('ThankYou component loaded successfully');
    console.log('Video sources:', videos);
  }, []);

  const handlePlayMainVideo = () => {
    if (mainVideoRef.current) {
      if (mainVideoRef.current.paused) {
        mainVideoRef.current.play().catch((error) => {
          console.error('Video play error:', error);
        });
        setIsMainVideoPlaying(true);
      } else {
        mainVideoRef.current.pause();
        setIsMainVideoPlaying(false);
      }
    }
  };

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error('Video load error:', e);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <section className="relative bg-slate-900 min-h-screen py-12">
      {/* Green check indicator */}
      <div className="fixed top-6 right-6 z-50">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
          <CheckCircle className="h-5 w-5 text-white" fill="currentColor" />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            You're Booked! 🎉
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Your call is scheduled. Follow these 3 steps to get the most out of your session.
          </p>
        </div>

        {/* Step 1: Watch This Video */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-400 mb-8 text-center">
            Step 1: Watch This Video Before Your Call
          </h2>
          <div className="max-w-xs sm:max-w-md mx-auto">
            <div className="relative w-full aspect-[3/4] bg-slate-800 rounded-lg sm:rounded-xl overflow-hidden shadow-2xl">
              {/* Actual Video */}
              <video 
                ref={mainVideoRef}
                className="w-full h-full object-cover"
                controls
                playsInline
                preload="metadata"
                onPlay={() => setIsMainVideoPlaying(true)}
                onPause={() => setIsMainVideoPlaying(false)}
                onEnded={() => setIsMainVideoPlaying(false)}
                onError={handleVideoError}
              >
                <source src={videos.thankYou} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              
              {/* Custom Play Button */}
              {!isMainVideoPlaying && (
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
                  onClick={handlePlayMainVideo}
                >
                  <div className="bg-yellow-400 hover:bg-yellow-300 text-slate-900 p-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl">
                    <Play className="h-8 w-8 ml-1" fill="currentColor" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step 2: Confirm Your Call */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-400 mb-8 text-center">
            Step 2: Confirm Your Call
          </h2>
          <div className="max-w-md mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Conference Room Call</h3>
                <p className="text-slate-600 text-sm mb-4">Tomorrow at 2:00 PM EST</p>
                <div className="flex space-x-3">
                  <button className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                    Join
                  </button>
                  <button className="flex-1 border border-slate-300 text-slate-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                    Maybe
                  </button>
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm text-center mt-4">
              You'll receive a calendar invitation with all the details
            </p>
          </div>
        </div>

        {/* Step 3: Watch These Videos */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-yellow-400 mb-8 text-center">
            Step 3: Watch These Videos Before Your Call
          </h2>
          <p className="text-slate-300 text-center mb-8">
            These videos will help you get the most out of your call and address common questions.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {[
              {
                id: 'video1',
                title: 'Can You Handle the Volume – or Want to Start Slow?',
                videoSrc: videos.video1
              },
              {
                id: 'video2', 
                title: 'How We Generate Your Leads!',
                videoSrc: videos.video2
              },
              {
                id: 'video3',
                title: 'Why Our Leads Are 100% Exclusive to You!',
                videoSrc: videos.video3
              }
            ].map((video) => (
              <div key={video.id} className="group">
                <div className="bg-slate-800 rounded-xl p-4 sm:p-5">
                  <h3 className="text-sm sm:text-base font-bold text-yellow-400 mb-3 sm:mb-4 text-center leading-tight min-h-[3rem] sm:min-h-[4rem] flex items-center justify-center px-2">
                    {video.title}
                  </h3>
                  <div className="relative w-full bg-slate-700 rounded-lg overflow-hidden" style={{ paddingBottom: '75%' }}>
                    <video 
                      className="absolute inset-0 w-full h-full object-contain bg-black"
                      controls
                      preload="metadata"
                      playsInline
                      controlsList="nodownload"
                      onError={handleVideoError}
                    >
                      <source src={video.videoSrc} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
