import React from 'react';
import { Megaphone, Users, Calendar } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: Megaphone,
      title: "AI Finds Hot Prospects",
      description: "Our AI scans millions of data points across social media, search behavior, and online activity to identify high-intent insurance prospects 24/7.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Users,
      title: "AI Nurtures & Qualifies",
      description: "Automated conversations warm up prospects, answer questions, and qualify them before they ever reach you. Only hot leads make it through.",
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      icon: Calendar,
      title: "AI Books Appointments",
      description: "When prospects are ready, our AI automatically schedules appointments directly to your calendar and adds all details to your CRM.",
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            How Our AI Works Its Magic
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our advanced AI system eliminates all the manual work, finding and booking hot prospects automatically while you focus on closing deals.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative group"
            >
              {/* Step number */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm z-10">
                {index + 1}
              </div>
              
              {/* Card */}
              <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 h-full">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${step.bgColor} mb-6`}>
                  <step.icon className={`h-8 w-8 ${step.color}`} />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Arrow connector (hidden on mobile) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 text-gray-300">
                  <svg className="w-12 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6 text-lg">
            Ready to let AI transform your lead generation?
          </p>
          <a 
            href="https://api.leadconnectorhq.com/widget/booking/wdHiVXd05Jz91Zf6aCB8"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
          >
            See AI in Action - Book Demo
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;