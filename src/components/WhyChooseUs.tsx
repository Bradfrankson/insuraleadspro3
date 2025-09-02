import React from 'react';
import { Star, Clock, Bot, MapPin, TrendingUp } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: Bot,
      title: "AI Lead Generation",
      description: "Our AI finds high-intent prospects 24/7, qualifies them automatically, and delivers only hot leads ready to buy.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Star,
      title: "100% Hot & Exclusive",
      description: "Every lead is fresh, exclusive to you, and pre-qualified. No competition, no sharing — just pure opportunity.",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      icon: Clock,
      title: "Auto-Booking System",
      description: "Leads automatically book appointments in your calendar while you sleep. Wake up to a full schedule every day.",
      color: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      icon: TrendingUp,
      title: "CRM Integration",
      description: "Leads drop directly into your CRM with full contact details, conversation history, and readiness score.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: MapPin,
      title: "Guaranteed ROI",
      description: "Pay only for qualified appointments that show up. If they don't show, you don't pay. 100% risk-free.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Why Our AI System Outperforms Everything Else
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We don't just give you leads. Our AI finds them, qualifies them, nurtures them, and books appointments — all automatically.
          </p>
        </div>

        {/* Benefits grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.slice(0, 3).map((benefit, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${benefit.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {benefit.title}
              </h3>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Second row */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {benefits.slice(3).map((benefit, index) => (
            <div 
              key={index + 3}
              className="bg-white rounded-xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${benefit.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <benefit.icon className={`h-8 w-8 ${benefit.color}`} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {benefit.title}
              </h3>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Feature highlight */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            The AI Advantage is Clear
          </h3>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            While your competitors chase cold leads and make endless calls, our AI is booking hot appointments directly to your calendar 24/7.
          </p>
          <a 
            href="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            Book AI Demo - See Live Results
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;