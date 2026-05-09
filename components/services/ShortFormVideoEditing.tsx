'use client';

import Image from 'next/image';
import { CheckCircle2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ShortFormVideoEditingProps {
  data: {
    title: string;
    description: string;
  };
}

export default function ShortFormVideoEditing({ data }: ShortFormVideoEditingProps) {
  return (
    <div className="bg-gradient-to-b from-indigo-50 to-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-indigo-600" />
                <span className="text-indigo-600 font-semibold">Short Form Video</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
                Video Editing That Hooks
              </h1>
              <p className="text-xl text-blue-700 mb-8 leading-relaxed">
                Engage your audience with audience-hooked content formatted for platforms like TikTok, Instagram Reels, and YouTube Shorts that drives viral engagement.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
                  Get Your Videos Made
                </Button>
                <Button size="lg" variant="outline" className="border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                  View Portfolio
                </Button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-indigo-200 to-indigo-400 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/assets/Logos/short.png"
                alt="Short Form Video Editing"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Platform Optimization',
                description: 'Content perfectly formatted for TikTok, Reels, Shorts, and more'
              },
              {
                title: 'Trend-Focused',
                description: 'We stay on top of trending sounds, effects, and editing styles'
              },
              {
                title: 'Fast Turnaround',
                description: 'Quick delivery without compromising quality'
              },
              {
                title: 'Engaging Transitions',
                description: 'Smooth, eye-catching transitions that keep viewers watching'
              },
              {
                title: 'Color Grading',
                description: 'Professional color correction and grading for cinematic look'
              },
              {
                title: 'Caption & SFX',
                description: 'Strategic captions and sound effects for maximum impact'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-blue-800 p-8 rounded-xl">
                <CheckCircle2 className="w-8 h-8 mb-4 text-indigo-300" />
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
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Editing Pipeline</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Review', description: 'Analyzing your raw footage and brief' },
              { step: '02', title: 'Cut', description: 'Creating dynamic cuts with trending sounds' },
              { step: '03', title: 'Polish', description: 'Adding effects, captions, and color grading' },
              { step: '04', title: 'Deliver', description: 'Multiple formats ready for all platforms' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-2">{item.title}</h3>
                <p className="text-blue-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-indigo-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Flexible Packages</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                videos: '5 Videos',
                features: ['Basic Editing', 'Color Grading', '5 Days Turnaround']
              },
              {
                name: 'Growth',
                videos: '15 Videos',
                features: ['Advanced Editing', 'Trend Integration', '3 Days Turnaround', 'Revisions Included']
              },
              {
                name: 'Elite',
                videos: 'Unlimited',
                features: ['Custom Concepts', 'Priority Delivery', 'Unlimited Revisions', 'Trend Monitoring']
              }
            ].map((pkg, index) => (
              <div key={index} className="bg-white border-2 border-indigo-200 rounded-xl p-8 hover:border-indigo-500 transition">
                <h3 className="text-2xl font-bold text-blue-900 mb-2">{pkg.name}</h3>
                <p className="text-indigo-600 font-semibold mb-6">{pkg.videos}</p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-blue-700">
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-indigo-600 to-blue-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Go Viral?</h2>
          <p className="text-xl text-indigo-100 mb-8">Let's create short-form videos that stop the scroll and keep viewers watching.</p>
          <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50">
            Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
}
