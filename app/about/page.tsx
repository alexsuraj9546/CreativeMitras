'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CheckCircle2, Target, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function About() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              About Creative Mitras
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Your partner in creating viral content that builds brands, engages audiences, and drives real business results.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">Our Story</h2>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  Creative Mitras was born from a simple idea: every brand has a unique story worth telling, and when told creatively, it can transform businesses.
                </p>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  Founded by a team of passionate creatives and digital enthusiasts, we saw a gap in the market. Brands needed more than just design—they needed partners who understood their vision and could translate it into content that truly resonates with audiences.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Today, we've helped countless brands create viral campaigns, build engaged communities, and achieve their business goals through strategic, creative solutions.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 border border-blue-200">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-2">500+</h3>
                    <p className="text-gray-700">Projects Completed</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-2">100+</h3>
                    <p className="text-gray-700">Happy Clients</p>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-blue-900 mb-2">5+</h3>
                    <p className="text-gray-700">Years of Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Values Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Our Mission & Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-xl p-8 shadow-md">
                <Target className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-2xl font-bold text-blue-900 mb-3">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  To empower brands with creative solutions that transform their ideas into viral, engaging content that builds audiences and drives business growth.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-8 shadow-md">
                <Heart className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-2xl font-bold text-blue-900 mb-3">We Care</h3>
                <p className="text-gray-700 leading-relaxed">
                  We genuinely care about our clients' success. Your goals become our goals, and we're committed to delivering excellence in every project.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-8 shadow-md">
                <Users className="w-10 h-10 text-blue-600 mb-4" />
                <h3 className="text-2xl font-bold text-blue-900 mb-3">Collaboration</h3>
                <p className="text-gray-700 leading-relaxed">
                  We believe in the power of teamwork. Our diverse team brings different perspectives that create exceptional results.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Why Choose Creative Mitras</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Expert Team',
                  description: 'Specialists in campaign design, video editing, web design, branding, and 3D CGI'
                },
                {
                  title: 'Proven Results',
                  description: 'Track record of successful campaigns and satisfied clients across industries'
                },
                {
                  title: 'Creative Innovation',
                  description: 'Always staying ahead of trends and leveraging latest technologies'
                },
                {
                  title: 'Client-Centric',
                  description: 'Your vision drives our work—we listen, understand, and deliver'
                },
                {
                  title: 'Fast Turnaround',
                  description: 'Without compromising quality, we deliver efficiently and on schedule'
                },
                {
                  title: 'Affordable Pricing',
                  description: 'Premium quality services at prices that work for your budget'
                }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-bold text-blue-900 mb-2">{item.title}</h3>
                    <p className="text-gray-700">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Work With Us?</h2>
            <p className="text-xl text-blue-100 mb-8">Let's create something amazing together.</p>
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
              Get in Touch →
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
