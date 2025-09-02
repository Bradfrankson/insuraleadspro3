import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsOfService: React.FC = () => {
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
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-lg text-gray-600">
            Last updated: January 1, 2025
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <div className="text-gray-700 space-y-4">
                <p>
                  By accessing and using InsuraLeadsPro's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Service Description</h2>
              <div className="text-gray-700 space-y-4">
                <p>
                  InsuraLeadsPro provides exclusive lead generation and appointment booking services specifically for licensed insurance professionals. Our services include:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Exclusive insurance leads across multiple niches</li>
                  <li>Automated appointment booking systems</li>
                  <li>Targeted advertising campaigns</li>
                  <li>Lead qualification and verification</li>
                  <li>Customer support and account management</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Eligibility Requirements</h2>
              <div className="text-gray-700 space-y-4">
                <p>To use our services, you must:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Be a licensed insurance professional in good standing</li>
                  <li>Provide valid licensing information and credentials</li>
                  <li>Comply with all applicable insurance regulations and laws</li>
                  <li>Be at least 18 years of age</li>
                  <li>Provide accurate and complete information during registration</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Payment Terms</h2>
              <div className="text-gray-700 space-y-4">
                <p>Payment terms and conditions:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All fees are due in advance unless otherwise agreed upon</li>
                  <li>Payments are processed securely through our payment partners</li>
                  <li>Refunds are subject to our refund policy outlined in Section 8</li>
                  <li>Late payments may result in service suspension</li>
                  <li>All prices are subject to change with 30 days notice</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Lead Exclusivity and Quality</h2>
              <div className="text-gray-700 space-y-4">
                <p>Our commitment to lead exclusivity:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All leads provided are exclusive to you and will not be resold</li>
                  <li>Leads are generated through legitimate marketing channels</li>
                  <li>All prospects have opted in to receive insurance information</li>
                  <li>We verify lead quality through our qualification process</li>
                  <li>Lead replacement policies apply for invalid or duplicate leads</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Client Responsibilities</h2>
              <div className="text-gray-700 space-y-4">
                <p>As a client, you agree to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Contact leads promptly and professionally</li>
                  <li>Comply with all applicable insurance laws and regulations</li>
                  <li>Maintain current licensing and credentials</li>
                  <li>Provide feedback on lead quality when requested</li>
                  <li>Use leads only for legitimate insurance sales purposes</li>
                  <li>Not share or resell leads to third parties</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Service Limitations</h2>
              <div className="text-gray-700 space-y-4">
                <p>Please note the following service limitations:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Lead volume may vary based on market conditions</li>
                  <li>We cannot guarantee specific conversion rates or sales results</li>
                  <li>Service availability may be limited in certain geographic areas</li>
                  <li>Technical issues may occasionally affect service delivery</li>
                  <li>We reserve the right to modify services with reasonable notice</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Refund Policy</h2>
              <div className="text-gray-700 space-y-4">
                <p>Our refund policy includes:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>30-day satisfaction guarantee for new clients</li>
                  <li>Refunds for invalid or duplicate leads</li>
                  <li>Pro-rated refunds for service cancellations</li>
                  <li>Refund requests must be submitted in writing</li>
                  <li>Processing time for approved refunds is 5-10 business days</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Termination</h2>
              <div className="text-gray-700 space-y-4">
                <p>Either party may terminate this agreement:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>With 30 days written notice for any reason</li>
                  <li>Immediately for breach of terms or illegal activity</li>
                  <li>Upon loss of required licensing or credentials</li>
                  <li>For non-payment of fees after notice period</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitation of Liability</h2>
              <div className="text-gray-700 space-y-4">
                <p>
                  InsuraLeadsPro's liability is limited to the amount paid for services in the preceding 12 months. We are not liable for indirect, incidental, or consequential damages arising from the use of our services.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact Information</h2>
              <div className="text-gray-700 space-y-4">
                <p>
                  For questions about these Terms of Service, please contact us:
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p><strong>InsuraLeadsPro</strong></p>
                  <p>Email: legal@insuraleadspro.com</p>
                  <p>Phone: (555) 123-LEADS</p>
                  <p>Address: 123 Business Ave, Suite 100, Professional City, PC 12345</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;