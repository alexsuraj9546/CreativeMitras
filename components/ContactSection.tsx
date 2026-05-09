'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([formData]);

      if (error) throw error;

      toast({
        title: 'Message sent successfully!',
        description: 'We\'ll get back to you soon.',
      });

      setFormData({
        name: '',
        email: '',
        service: '',
        message: ''
      });
    } catch (error) {
      toast({
        title: 'Error sending message',
        description: 'Please try again later.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900 mb-12">
          Tell us what you need
        </h2>

        <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
            <Input
              placeholder="Your name / Company name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              className="bg-white"
            />
            <Input
              type="email"
              placeholder="Your work email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              className="bg-white"
            />
            <Input
              placeholder="Service you are looking for"
              value={formData.service}
              onChange={(e) => setFormData({...formData, service: e.target.value})}
              required
              className="bg-white"
            />
          </div>

          <Textarea
            placeholder="Describe your problem your are facing"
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
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </Button>
        </form>
      </div>
    </section>
  );
}
