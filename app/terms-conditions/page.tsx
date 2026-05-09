'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function TermsConditions() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Terms & Conditions
            </h1>
            <p className="text-xl text-blue-100">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">1. Agreement to Terms</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              By accessing and using the Creative Mitras website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">2. Use License</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Permission is granted to temporarily download one copy of the materials (information or software) on Creative Mitras' website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose or for any public display</li>
              <li>Attempt to decompile or reverse engineer any software contained on the site</li>
              <li>Remove any copyright or other proprietary notations from the materials</li>
              <li>Transferring the materials to another person or "mirror" the materials on any other server</li>
            </ul>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">3. Disclaimer</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              The materials on Creative Mitras' website are provided on an 'as is' basis. Creative Mitras makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">4. Limitations</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              In no event shall Creative Mitras or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Creative Mitras' website, even if Creative Mitras or a Creative Mitras authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">5. Accuracy of Materials</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              The materials appearing on Creative Mitras' website could include technical, typographical, or photographic errors. Creative Mitras does not warrant that any of the materials on its website are accurate, complete, or current. Creative Mitras may make changes to the materials contained on its website at any time without notice.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">6. Links</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Creative Mitras has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Creative Mitras of the site. Use of any such linked website is at the user's own risk.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">7. Modifications</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Creative Mitras may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">8. Governing Law</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">9. Project Scope & Deliverables</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              All projects undertaken by Creative Mitras will be within the scope defined in the project proposal or contract. Additional work beyond the agreed scope will be charged separately.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">10. Payment Terms</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Invoices are due within 30 days of issuance unless otherwise specified. Late payments may result in project suspension until payment is received.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">11. Contact Information</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              If you have any questions about these Terms and Conditions:
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-gray-700"><strong>Creative Mitras</strong></p>
              <p className="text-gray-700">Email: legal@creativemitras.com</p>
              <p className="text-gray-700">WhatsApp: <a href="https://wa.me/919234998010" className="text-blue-600 hover:underline">+91 9234998010</a></p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
