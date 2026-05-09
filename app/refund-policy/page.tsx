'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RefundPolicy() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Refund Policy
            </h1>
            <p className="text-xl text-blue-100">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Our Refund Policy</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              At Creative Mitras, we are committed to providing high-quality services. If you're not satisfied with our work, we have a refund policy to ensure your satisfaction.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">1. Refund Eligibility</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              You may request a refund within 7 days of the completion of your project or delivery of services under the following conditions:
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>The delivered work does not meet the agreed-upon specifications</li>
                <li>The work quality is significantly below industry standards</li>
                <li>There are unresolved technical issues with the deliverable</li>
                <li>The project was not initiated or work has not begun</li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">2. Non-Refundable Services</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              The following situations are NOT eligible for refunds:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Change of mind after project completion</li>
              <li>Refusal to provide necessary feedback or materials during the project</li>
              <li>Projects delayed due to client's failure to provide feedback or assets</li>
              <li>Partial or substantial work has been completed</li>
              <li>Revision requests beyond the agreed scope</li>
            </ul>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">3. Refund Process</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              To request a refund:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 mb-6">
              <li>Contact us within 7 days of project completion</li>
              <li>Provide detailed explanation of issues with the work</li>
              <li>Provide evidence or screenshots of the problem</li>
              <li>Allow us 3-5 business days to review your refund request</li>
              <li>If approved, refunds will be processed within 7-10 business days</li>
            </ol>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">4. Revisions Before Refund</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Before approving a refund, we will offer to revise the work. Most issues can be resolved through our revision process. Refunds are only processed if revisions cannot resolve the issue.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">5. Partial Refunds</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Depending on the stage of the project and work completed, partial refunds may be offered. The refund amount will be calculated based on the percentage of work completed and project stage.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">6. Contact Us</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              For refund inquiries or to initiate a refund request:
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-gray-700"><strong>Creative Mitras</strong></p>
              <p className="text-gray-700">Email: refunds@creativemitras.com</p>
              <p className="text-gray-700">WhatsApp: <a href="https://wa.me/919234998010" className="text-blue-600 hover:underline">+91 9234998010</a></p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
