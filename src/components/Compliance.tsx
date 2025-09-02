import React from 'react';
import { ArrowLeft, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Compliance: React.FC = () => {
  const complianceItems = [
    {
      title: "TCPA Compliance",
      description: "All leads have provided express written consent to be contacted about insurance products via phone, text, or email."
    },
    {
      title: "CAN-SPAM Act",
      description: "Our email marketing practices comply with all CAN-SPAM requirements including opt-out mechanisms and sender identification."
    },
    {
      title: "State Insurance Regulations",
      description: "We adhere to all state-specific insurance marketing and lead generation regulations across all 50 states."
    },
    {
      title: "Data Protection",
      description: "Consumer data is protected with enterprise-grade security measures and handled according to privacy best practices."
    },
    {
      title: "Lead Verification",
      description: "All leads undergo verification processes to ensure accuracy and compliance with consent requirements."
    },
    {
      title: "Licensing Requirements",
      description: "We only work with properly licensed insurance professionals and verify credentials before service activation."
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back button */}
        <Link 
          to="/"
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 rounded-full mb-6">
            <Shield className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Compliance & Regulations</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            InsuraLeadsPro maintains the highest standards of compliance with all applicable laws and regulations governing insurance lead generation and marketing.
          </p>
        </div>

        {/* Compliance items */}
        <div className="space-y-6 mb-12">
          {complianceItems.map((item, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-green-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional compliance information */}
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Compliance Commitment</h2>
            <div className="text-gray-700 space-y-4">
              <p>
                At InsuraLeadsPro, compliance isn't just a requirement—it's fundamental to our business model. We understand that insurance professionals operate in a highly regulated environment, and we've built our systems and processes to ensure full compliance with all applicable laws and regulations.
              </p>
              <p>
                Our compliance program includes regular audits, staff training, and continuous monitoring of regulatory changes to ensure our practices remain current and compliant.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Lead Generation Standards</h2>
            <div className="text-gray-700 space-y-4">
              <p>Every lead in our system meets strict compliance standards:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Express written consent for contact via phone, email, and text</li>
                <li>Clear disclosure of insurance product interest</li>
                <li>Opt-in confirmation through double opt-in processes</li>
                <li>Timestamp and IP address tracking for consent verification</li>
                <li>Regular consent re-validation for aged leads</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Agent Responsibilities</h2>
            <div className="text-gray-700 space-y-4">
              <p>While we ensure compliant lead generation, agents using our services must also maintain compliance:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Maintain current insurance licensing in all states where conducting business</li>
                <li>Follow all state and federal regulations for insurance sales</li>
                <li>Respect Do Not Call registry requirements</li>
                <li>Provide required disclosures during sales conversations</li>
                <li>Maintain appropriate errors and omissions insurance</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Regulatory Updates</h2>
            <div className="text-gray-700 space-y-4">
              <p>
                We continuously monitor regulatory changes and update our practices accordingly. Our legal and compliance team reviews new regulations and implements necessary changes to maintain full compliance across all jurisdictions.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions or Concerns</h2>
            <div className="text-gray-700 space-y-4">
              <p>
                If you have questions about our compliance practices or need to report a compliance concern, please contact our compliance team:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Compliance Department</strong></p>
                <p>Email: compliance@insuraleadspro.com</p>
                <p>Phone: (555) 123-LEADS ext. 101</p>
                <p>Address: 123 Business Ave, Suite 100, Professional City, PC 12345</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Compliance;