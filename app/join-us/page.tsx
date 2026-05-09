'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Briefcase, Users, Zap, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function JoinUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    experience: '',
    portfolio: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('join_us_submissions')
        .insert([formData]);

      if (error) throw error;

      toast({
        title: 'Application submitted!',
        description: 'We\'ll review your application and get back to you soon.',
      });

      setFormData({
        name: '',
        email: '',
        position: '',
        experience: '',
        portfolio: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: 'Error submitting application',
        description: 'Please try again later.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Join Creative Mitras
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
              Be part of a team that creates viral content and transforms brands. We're looking for talented individuals who are passionate about creativity.
            </p>
          </div>
        </section>

        {/* Why Join Us Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">Why Join Our Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
                <Zap className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-3">Growth Opportunities</h3>
                <p className="text-gray-700">Continuous learning and career development in a fast-growing agency</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
                <Heart className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-3">Creative Freedom</h3>
                <p className="text-gray-700">Work on diverse projects with creative autonomy and innovation</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
                <Users className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-3">Collaborative Team</h3>
                <p className="text-gray-700">Work alongside talented professionals in a supportive culture</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 text-center">
                <Briefcase className="w-10 h-10 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-blue-900 mb-3">Competitive Benefits</h3>
                <p className="text-gray-700">Great compensation, flexible hours, and work-life balance</p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-12 text-center">We're Always Looking For</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Video Editors',
                  skills: ['Adobe Premiere / Final Cut Pro', 'Motion Graphics', 'Color Grading', 'Trend Knowledge']
                },
                {
                  title: 'Graphic Designers',
                  skills: ['UI/UX Design', 'Adobe Creative Suite', 'Brand Design', 'Illustration']
                },
                {
                  title: 'Content Creators',
                  skills: ['Script Writing', 'Content Strategy', 'Social Media Trends', 'Storytelling']
                },
                {
                  title: '3D Artists & CGI Specialists',
                  skills: ['Blender / Maya', 'Product Visualization', 'Animation', 'Rendering']
                },
                {
                  title: 'Web Developers',
                  skills: ['React / Next.js', 'Full Stack Development', 'UI Implementation', 'Performance']
                },
                {
                  title: 'Social Media Managers',
                  skills: ['Content Management', 'Analytics', 'Community Management', 'Growth Strategies']
                }
              ].map((position, index) => (
                <div key={index} className="bg-white rounded-xl p-8 shadow-md">
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">{position.title}</h3>
                  <ul className="space-y-2">
                    {position.skills.map((skill, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Application Form Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-900 mb-12">
              Apply Now
            </h2>

            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl border border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Input
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="bg-white"
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="bg-white"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Input
                  placeholder="Position You're Applying For"
                  value={formData.position}
                  onChange={(e) => setFormData({...formData, position: e.target.value})}
                  required
                  className="bg-white"
                />
                <Input
                  placeholder="Years of Experience"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  required
                  className="bg-white"
                />
              </div>

              <Input
                placeholder="Portfolio URL or LinkedIn Profile"
                value={formData.portfolio}
                onChange={(e) => setFormData({...formData, portfolio: e.target.value})}
                className="w-full mb-6 bg-white"
              />

              <Textarea
                placeholder="Tell us why you'd be a great fit for Creative Mitras"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                className="mb-6 min-h-[150px] bg-white"
              />

              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="w-full md:w-auto bg-gradient-to-r from-blue-900 to-purple-900 hover:opacity-90 text-lg px-12 py-6 h-auto"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
