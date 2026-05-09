'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Privacy Policy
            </h1>
            <p className="text-xl text-blue-100">Last updated: {new Date().toLocaleDateString()}</p>
          </div>
        </section>

        {/* Content Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">Introduction</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Creative Mitras ("we", "us", "our", or "Company") operates the website and provides various services. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">1. Information We Collect</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We may collect information about you in a variety of ways. The information we may collect on the site includes:
            </p>
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6">
              <h3 className="font-bold text-blue-900 mb-3">Personal Data</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Name, email address, and contact information</li>
                <li>Company name and business information</li>
                <li>Portfolio links and professional information</li>
                <li>Any information provided through contact forms</li>
              </ul>
            </div>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">2. Use of Your Information</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the site to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>Process your transactions and send related information</li>
              <li>Email you regarding your order or service request</li>
              <li>Fulfill and manage your requests for our services</li>
              <li>Generate a personal profile about you</li>
              <li>Increase the efficiency and operation of the site</li>
              <li>Monitor and analyze usage and trends to improve your experience</li>
              <li>Notify you of updates to the site</li>
              <li>Offer new products, services, and features</li>
            </ul>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">3. Disclosure of Your Information</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We may share your information in the following situations:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
              <li>By law or to protect our rights and the rights of our users</li>
              <li>To contractors and service providers who assist us in operating the site</li>
              <li>To comply with laws and regulations</li>
              <li>To protect against fraud and security threats</li>
            </ul>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">4. Security of Your Information</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We use administrative, technical, and physical security measures to help protect your personal information. Although we strive to protect your personal information, we cannot guarantee its absolute security.
            </p>

            <h2 className="text-3xl font-bold text-blue-900 mb-6 mt-12">5. Contact Us</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              If you have questions or comments about this Privacy Policy, please contact us at:
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <p className="text-gray-700"><strong>Creative Mitras</strong></p>
              <p className="text-gray-700">Email: contact@creativemitras.com</p>
              <p className="text-gray-700">WhatsApp: <a href="https://wa.me/919234998010" className="text-blue-600 hover:underline">+91 9234998010</a></p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
