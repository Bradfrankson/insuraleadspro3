import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Are these leads really exclusive?",
      answer: "Absolutely. We never resell our leads. Once a lead is delivered to you, it's yours forever. No other agent will receive the same prospect information, ensuring you have zero competition for that opportunity."
    },
    {
      question: "How do the appointments get booked automatically?",
      answer: "We use advanced automated scheduling software that integrates directly with your calendar. When a prospect expresses interest, our AI system immediately offers them available time slots and books confirmed appointments without any manual intervention from you."
    },
    {
      question: "What insurance niches do you cover?",
      answer: "We specialize in all major insurance lines: Life Insurance, Mortgage Protection, Final Expense, Health Insurance, Medicare, and Annuities. Our targeting technology adapts to each niche's unique audience and messaging requirements."
    },
    {
      question: "What's the cost per lead?",
      answer: "Pricing varies depending on your chosen niche, geographic location, and volume requirements. We'll create a custom plan that fits your budget and goals. Most agents see positive ROI within their first 30 days, making the investment self-funding."
    },
    {
      question: "How quickly will I start receiving leads?",
      answer: "Once your campaign is live (typically within 24-48 hours), you can expect to receive your first leads within 2-3 business days. Our goal is to have appointments booking to your calendar within the first week."
    },
    {
      question: "Do I need special software or tools?",
      answer: "No additional software required. We handle all the technical aspects. You just need a calendar system (Google Calendar, Outlook, etc.) and your existing CRM or contact management system. We provide simple integration instructions."
    },
    {
      question: "What if the leads don't convert?",
      answer: "We're confident in our lead quality, which is why we offer performance guarantees. If you're not satisfied with the results in your first 30 days, we'll work with you to optimize the campaigns or provide additional leads at no extra cost."
    },
    {
      question: "Can I control my lead volume and schedule?",
      answer: "Absolutely. You have complete control over how many leads you receive daily/weekly, what times appointments can be booked, and which days you want to be available. You can scale up or down based on your capacity and goals."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Everything you need to know about our exclusive lead generation system.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors duration-200 rounded-xl"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="h-6 w-6 text-blue-600 flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-6 w-6 text-gray-400 flex-shrink-0" />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6 border-t border-gray-100">
                  <p className="text-gray-600 text-lg leading-relaxed pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6 text-lg">
            Still have questions? We're here to help.
          </p>
          <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
            Schedule a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;