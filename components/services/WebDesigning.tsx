'use client';

import Image from 'next/image';
import { CheckCircle2, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WebDesigningProps {
  data: {
    title: string;
    description: string;
  };
}

export default function WebDesigning({ data }: WebDesigningProps) {
  return (
    <div className="bg-gradient-to-b from-cyan-50 to-white">
      {/* Hero Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Globe className="w-6 h-6 text-cyan-600" />
                <span className="text-cyan-600 font-semibold">Web Design</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 mb-6">
                Websites That Convert
              </h1>
              <p className="text-xl text-blue-700 mb-8 leading-relaxed">
                Elevating your brand's online presence with stunning, user-focused web designs that drive clicks, engagement, and conversions effectively.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700">
                  Build Your Website
                </Button>
                <Button size="lg" variant="outline" className="border-cyan-600 text-cyan-600 hover:bg-cyan-50">
                  See Our Work
                </Button>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-cyan-200 to-blue-400 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/assets/Logos/web icon.png"
                alt="Web Designing"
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
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">What We Design</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Responsive Design',
                description: 'Perfect on all devices - desktop, tablet, and mobile'
              },
              {
                title: 'User Experience',
                description: 'Intuitive navigation that guides visitors to conversion'
              },
              {
                title: 'Performance',
                description: 'Lightning-fast loading speeds for better engagement'
              },
              {
                title: 'SEO Optimized',
                description: 'Built for search engines to maximize visibility'
              },
              {
                title: 'E-Commerce',
                description: 'Powerful online stores that sell 24/7'
              },
              {
                title: 'CMS Integration',
                description: 'Easy content management without coding knowledge'
              }
            ].map((service, index) => (
              <div key={index} className="bg-blue-800 p-8 rounded-xl">
                <CheckCircle2 className="w-8 h-8 mb-4 text-cyan-300" />
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-blue-100">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Modern Tech Stack</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Frontend</h3>
              <ul className="space-y-3">
                {['React & Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'].map((tech, i) => (
                  <li key={i} className="flex items-center gap-3 text-blue-700">
                    <div className="w-3 h-3 rounded-full bg-cyan-600"></div>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Backend & Tools</h3>
              <ul className="space-y-3">
                {['Node.js & Express', 'Database Solutions', 'API Integration', 'Analytics'].map((tech, i) => (
                  <li key={i} className="flex items-center gap-3 text-blue-700">
                    <div className="w-3 h-3 rounded-full bg-cyan-600"></div>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-cyan-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Design Process</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discover', description: 'Understanding your goals and audience' },
              { step: '02', title: 'Design', description: 'Creating wireframes and mockups' },
              { step: '03', title: 'Develop', description: 'Building with cutting-edge technology' },
              { step: '04', title: 'Deploy', description: 'Launching and monitoring performance' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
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
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-cyan-600 to-blue-800 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready for a Web Presence That Works?</h2>
          <p className="text-xl text-cyan-100 mb-8">Let's build a website that doesn't just look good, but drives real business results.</p>
          <Button size="lg" className="bg-white text-cyan-600 hover:bg-cyan-50">
            Start Your Web Project
          </Button>
        </div>
      </section>
    </div>
  );
}
