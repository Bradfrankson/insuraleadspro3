import React from 'react';
import { Users, Award, Target, Zap } from 'lucide-react';

const AboutUs: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: "Laser-Focused",
      description: "Built specifically for insurance professionals"
    },
    {
      icon: Award,
      title: "Proven Results", 
      description: "Track record of success across all insurance niches"
    },
    {
      icon: Zap,
      title: "Cutting-Edge Tech",
      description: "Advanced automation and AI-powered systems"
    },
    {
      icon: Users,
      title: "Agent-First",
      description: "Every decision made with agent success in mind"
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">
              Built by Insurance Experts, for Insurance Professionals
            </h2>
            
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
              <p>
                We're a dedicated marketing agency built specifically for insurance agents. Our mission is to 
                eliminate the frustration of chasing cold leads and replace it with a predictable, automated lead flow.
              </p>
              
              <p>
                We combine targeted advertising, automation technology, and exclusive lead delivery so you can 
                focus on what you do best — closing deals, not hunting for prospects.
              </p>
              
              <p>
                Our team includes former insurance agents, digital marketing experts, and automation specialists 
                who understand the unique challenges of the insurance industry. We've been where you are, and we 
                know exactly what it takes to succeed.
              </p>
            </div>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {values.map((value, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <value.icon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{value.title}</h4>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - Image and stats */}
          <div className="space-y-8">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional marketing team working on insurance campaigns"
                className="rounded-xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-gray-600 font-semibold">Happy Agents</div>
                </div>
              </div>
            </div>

            {/* Company stats */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Company Milestones</h4>
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">50,000+</div>
                  <div className="text-gray-600">Leads Delivered</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">$10M+</div>
                  <div className="text-gray-600">Agent Revenue Generated</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">98%</div>
                  <div className="text-gray-600">Lead Accuracy Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">24/7</div>
                  <div className="text-gray-600">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mission statement */}
        <div className="mt-20 text-center">
          <div className="bg-blue-50 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
              To empower insurance professionals with the tools, technology, and exclusive leads they need to build 
              thriving practices while maintaining work-life balance. We believe every agent deserves a predictable 
              pipeline of qualified prospects without the stress of constant prospecting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;