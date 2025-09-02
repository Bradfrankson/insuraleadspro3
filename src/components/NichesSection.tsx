import React from 'react';
import { Heart, Home, Users, Shield, User, TrendingUp } from 'lucide-react';

const NichesSection: React.FC = () => {
  const niches = [
    {
      icon: Heart,
      title: "Life Insurance",
      description: "Reach families looking to secure their future and protect their loved ones with comprehensive coverage.",
      color: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200"
    },
    {
      icon: Home,
      title: "Mortgage Protection",
      description: "Connect with homeowners who need protection in case of disability, illness, or death to safeguard their property.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Users,
      title: "Final Expense",
      description: "Help seniors looking to ease the financial burden on their loved ones with dignified final expense coverage.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: Shield,
      title: "Health Insurance",
      description: "Find individuals and families actively searching for affordable health coverage options and guidance.",
      color: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200"
    },
    {
      icon: User,
      title: "Medicare",
      description: "Connect with retirees and seniors seeking clarity and guidance on their Medicare options and supplements.",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200"
    },
    {
      icon: TrendingUp,
      title: "Annuities",
      description: "Reach people preparing for long-term retirement security and wealth preservation strategies.",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200"
    }
  ];

  return (
    <section id="niches" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Insurance Niches We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Whether you're selling life, health, or Medicare — our lead system adapts to your niche, 
            delivering ready-to-book clients who want to talk to you right now.
          </p>
        </div>

        {/* Niches grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {niches.map((niche, index) => (
            <div 
              key={index}
              className={`bg-white rounded-xl p-8 border-2 ${niche.borderColor} hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group`}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${niche.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <niche.icon className={`h-8 w-8 ${niche.color}`} />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {niche.title}
              </h3>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                {niche.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom section with image and additional text */}
        <div className="mt-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img 
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Insurance agents working with diverse clients"
              className="rounded-xl shadow-lg"
            />
          </div>
          
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Every Niche. Every Market. Every Lead.
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Our advanced targeting technology ensures you reach the right prospects in your specific insurance niche. 
              From young families needing life insurance to seniors exploring Medicare options — we deliver quality leads 
              that convert into real business.
            </p>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Geo-targeted to your service area
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Age and demographic filtering
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Interest-based audience targeting
              </li>
              <li className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                Behavior-driven lead scoring
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NichesSection;