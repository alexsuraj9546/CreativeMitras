'use client';

import Image from 'next/image';
import { CheckCircle2, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BrandingProps {
  data: {
    title: string;
    description: string;
  };
}

export default function Branding({ data }: BrandingProps) {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-6 h-6 text-blue-600" />
                <span className="text-blue-600 font-semibold">Brand Identity</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
                Your Identity, Perfected
              </h1>
              <p className="text-xl text-blue-700 mb-8 leading-relaxed">
                Build your identity with visuals that are instantly recognizable, memorable, and deeply connected to your values. Stand out in a crowded market.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  Create Your Brand
                </Button>
                <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                  View Brands
                </Button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-blue-200 to-purple-400 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/assets/Logos/Branding.png"
                alt="Branding"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Elements Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Complete Brand Package</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Logo Design',
                description: 'Timeless logos that represent your brand essence'
              },
              {
                title: 'Color Palette',
                description: 'Psychology-based color systems for brand recognition'
              },
              {
                title: 'Typography',
                description: 'Custom font pairing that defines your voice'
              },
              {
                title: 'Brand Guidelines',
                description: 'Comprehensive guidelines for consistent application'
              },
              {
                title: 'Visual Elements',
                description: 'Icons, patterns, and imagery that tell your story'
              },
              {
                title: 'Brand Voice',
                description: 'Messaging framework and tone of voice guide'
              }
            ].map((element, index) => (
              <div key={index} className="bg-blue-800 p-8 rounded-xl">
                <CheckCircle2 className="w-8 h-8 mb-4 text-blue-300" />
                <h3 className="text-xl font-bold mb-3">{element.title}</h3>
                <p className="text-blue-100">{element.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Branding Matters */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Why Branding Matters</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                stat: '80%',
                description: 'Of customers prefer brands with consistent branding'
              },
              {
                stat: '3x',
                description: 'Higher revenue potential with strong brand identity'
              },
              {
                stat: '77%',
                description: 'Of consumers make purchases based on brand recognition'
              },
              {
                stat: '15%',
                description: 'Average increase in brand value from good branding'
              }
            ].map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl">
                <div className="text-4xl font-bold text-blue-600 mb-3">{item.stat}</div>
                <p className="text-blue-900 text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-blue-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Branding Journey</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'Deep dive into your story and values' },
              { step: '02', title: 'Strategy', description: 'Positioning and brand architecture' },
              { step: '03', title: 'Design', description: 'Creating visual identity system' },
              { step: '04', title: 'Launch', description: 'Rollout and implementation' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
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
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Build a Brand That Lasts?</h2>
          <p className="text-xl text-blue-100 mb-8">Let's create a brand identity that resonates with your audience and stands the test of time.</p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
            Begin Your Brand
          </Button>
        </div>
      </section>
    </div>
  );
}
