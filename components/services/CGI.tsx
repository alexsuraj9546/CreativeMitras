'use client';

import Image from 'next/image';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CGIProps {
  data: {
    title: string;
    description: string;
  };
}

export default function CGI({ data }: CGIProps) {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-blue-600" />
                <span className="text-blue-600 font-semibold">3D & CGI</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
                Stunning Visuals That Engage
              </h1>
              <p className="text-xl text-blue-700 mb-8 leading-relaxed">
                Increase your social media engagement and attract new clients with stunning 3D CGI content that captures attention and drives conversions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Explore CGI Services
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  See Our Renders
                </Button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-blue-200 to-indigo-400 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/assets/Logos/CGI.png"
                alt="CGI"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">CGI Solutions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Product Visualization',
                description: 'Photorealistic 3D models of your products for all angles'
              },
              {
                title: 'Animation',
                description: 'Smooth, engaging animations that showcase movement'
              },
              {
                title: 'Architectural Rendering',
                description: 'Stunning renderings of buildings and interior spaces'
              },
              {
                title: 'Character Design',
                description: 'Custom 3D characters and mascots for your brand'
              },
              {
                title: 'Motion Graphics',
                description: 'Dynamic animations for presentations and videos'
              },
              {
                title: 'Interactive Experiences',
                description: '3D web experiences that engage your audience'
              }
            ].map((service, index) => (
              <div key={index} className="bg-blue-800 p-8 rounded-xl">
                <CheckCircle2 className="w-8 h-8 mb-4 text-blue-300" />
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-blue-100">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Why Choose CGI</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Cost Effective',
                description: 'More affordable than physical production while maintaining quality'
              },
              {
                title: 'Creative Freedom',
                description: 'No limits to what you can visualize and create'
              },
              {
                title: 'Quick Revisions',
                description: 'Easy modifications without reshooting or rebuilding'
              },
              {
                title: 'Higher Engagement',
                description: 'Unique visuals that stand out in crowded feeds'
              },
              {
                title: 'Scalability',
                description: 'Create variations for different markets and platforms'
              },
              {
                title: 'Photorealistic',
                description: 'Indistinguishable from real photography for most uses'
              }
            ].map((benefit, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-xl border-2 border-blue-200">
                <h3 className="text-xl font-bold text-blue-900 mb-3">{benefit.title}</h3>
                <p className="text-blue-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Creation Process</h2>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { step: '01', title: 'Concept' },
              { step: '02', title: 'Modeling' },
              { step: '03', title: 'Texturing' },
              { step: '04', title: 'Rendering' },
              { step: '05', title: 'Polish' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-xl font-bold text-white">{item.step}</span>
                </div>
                <p className="text-blue-900 font-semibold">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Perfect For</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'E-commerce Product Shots',
              'Social Media Campaigns',
              'Video Marketing',
              'Website Headers',
              'Brand Storytelling',
              'Presentations',
              'Advertising',
              'Event Promotions'
            ].map((useCase, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-100 to-blue-50 p-6 rounded-lg border border-blue-200">
                <CheckCircle2 className="w-6 h-6 text-blue-600 mb-3" />
                <p className="text-blue-900 font-semibold">{useCase}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Bring Ideas to Life?</h2>
          <p className="text-xl text-blue-100 mb-8">Let's create stunning 3D CGI content that captures attention and drives engagement for your brand.</p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            Start Your CGI Project
          </Button>
        </div>
      </section>
    </div>
  );
}
