'use client';

import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CampaignDesignProps {
  data: {
    title: string;
    description: string;
  };
}

export default function CampaignDesign({ data }: CampaignDesignProps) {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
                Campaign Design
              </h1>
              <p className="text-xl text-blue-700 mb-8 leading-relaxed">
                Build brands and create lasting impressions with cohesive communication strategies that resonate with your audience and drive results.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Get Started
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-blue-200 to-blue-400 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/assets/Logos/campaign logo.png"
                alt="Campaign Design"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What We Deliver</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Strategic Planning',
                description: 'Comprehensive campaign strategy aligned with your business goals'
              },
              {
                title: 'Visual Identity',
                description: 'Cohesive design elements that represent your brand essence'
              },
              {
                title: 'Multi-Channel Design',
                description: 'Consistent branding across all digital and print platforms'
              },
              {
                title: 'Messaging Framework',
                description: 'Compelling copy and messaging that drives engagement'
              },
              {
                title: 'Asset Creation',
                description: 'Professional graphics, videos, and promotional materials'
              },
              {
                title: 'Performance Tracking',
                description: 'Metrics and analytics to measure campaign success'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-blue-800 p-8 rounded-xl">
                <CheckCircle2 className="w-8 h-8 mb-4 text-blue-300" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-blue-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Our Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Understanding your brand, audience, and goals' },
              { step: '02', title: 'Strategy', description: 'Developing a comprehensive campaign roadmap' },
              { step: '03', title: 'Design', description: 'Creating compelling visual and messaging assets' },
              { step: '04', title: 'Launch', description: 'Deploying and optimizing your campaign' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">{item.title}</h3>
                <p className="text-blue-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Launch Your Campaign?</h2>
          <p className="text-xl text-blue-100 mb-8">Let's create something extraordinary that captures hearts and drives results.</p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            Start Your Campaign Today
          </Button>
        </div>
      </section>
    </div>
  );
}
