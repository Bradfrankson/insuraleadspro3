import React from 'react';
import { Star, Calendar, TrendingUp, Target } from 'lucide-react';

const ResultsProof: React.FC = () => {
  const stats = [
    {
      icon: Calendar,
      number: "1000+",
      label: "Hot Leads Generated in 90 Days",
      description: "Per agent via AI automation"
    },
    {
      icon: TrendingUp,
      number: "85%",
      label: "AI Qualification Accuracy",
      description: "Only qualified leads reach you"
    },
    {
      icon: Target,
      number: "24/7",
      label: "Automated Lead Generation",
      description: "AI works while you sleep"
    },
    {
      icon: Star,
      number: "5x",
      label: "Higher ROI vs Cold Calling",
      description: "Proven by our client data"
    }
  ];

  const testimonials = [
    {
      name: "Michael Rodriguez",
      title: "Life Insurance Agent",
      location: "Dallas, TX",
      quote: "The AI system is incredible! I went from making 200 cold calls a week to having 25+ hot appointments automatically booked. My income tripled in 4 months.",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "Sarah Chen",
      title: "Medicare Specialist", 
      location: "Phoenix, AZ",
      quote: "I wake up every morning to 3-5 new appointments already booked by the AI. These leads are so hot, my close rate went from 12% to 65%. It's like magic!",
      image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=150"
    },
    {
      name: "David Thompson",
      title: "Final Expense Broker",
      location: "Miami, FL",
      quote: "The CRM integration is seamless. Leads appear with full conversation history and readiness scores. I know exactly what to say before I even call. Closing deals has never been easier.",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150"
    }
  ];

  return (
    <section id="results" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Real AI Results from Real Agents
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join hundreds of insurance professionals who've eliminated cold calling forever with our AI-powered lead generation system.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="text-center bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-50 mb-4">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {stat.number}
              </div>
              <div className="text-lg font-semibold text-gray-900 mb-1">
                {stat.label}
              </div>
              <div className="text-sm text-gray-500">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What Our Agents Are Saying
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Star rating */}
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                {/* Quote */}
                <blockquote className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                
                {/* Author */}
                <div className="flex items-center">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {testimonial.title}
                    </div>
                    <div className="text-gray-500 text-sm">
                      {testimonial.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success story highlight */}
        <div className="mt-20 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-8 lg:p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Success Story: From Cold Calling Hell to AI Heaven
          </h3>
          <p className="text-xl text-green-100 mb-6 max-w-3xl mx-auto leading-relaxed">
            "I was making 300 cold calls a week with a 2% success rate. Now the AI generates 1000+ hot leads every 90 days and books 80% of them automatically. My stress is gone and my income quadrupled."
          </p>
          <div className="text-lg font-semibold mb-6">
            — Jennifer Adams, Health Insurance Broker, Seattle, WA
          </div>
          <a 
            href="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            Get Your AI Success Story
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResultsProof;