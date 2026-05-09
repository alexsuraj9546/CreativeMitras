'use client';

import { Instagram, Facebook, Linkedin, Twitter, Youtube, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-blue-900 to-purple-900 text-white py-12 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/logo/Logo.png"
                alt="Creative Mitras Logo"
                className="w-12 h-12 md:w-14 md:h-14 object-contain"
              />
              <div>
                <div className="text-lg font-bold">
                  <span className="text-white">Creative </span>
                  <span className="text-blue-300">Mitras</span>
                </div>
              </div>
            </div>
            <p className="text-blue-100 text-sm">
              Turning your ideas into viral content that builds audiences and drives results.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Useful links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-blue-100 hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="text-blue-100 hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/refund-policy" className="text-blue-100 hover:text-white transition-colors">
                  Refund Policy
                </a>
              </li>
              <li>
                <a href="/terms-conditions" className="text-blue-100 hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="/faqs" className="text-blue-100 hover:text-white transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Connect With Us</h3>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3">
                <MessageCircle size={20} className="text-green-400" />
                <a
                  href="https://wa.me/919234998010"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-100 hover:text-white transition-colors text-sm"
                >
                  WhatsApp Business
                </a>
              </div>
            </div>

            <h3 className="font-bold text-lg mb-4">Our Social Media</h3>
            <div className="flex gap-4 mb-6 flex-wrap">
              <a
                href="https://www.instagram.com/yourcreativemitras/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61577003256254"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/creative-mitras/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://x.com/creativemitras"
                target="_blank"
                rel="noopener noreferrer"
                title="X (Twitter)"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="https://www.youtube.com/@Creativemitras"
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-blue-100 text-sm">
          <p>© {new Date().getFullYear()} Creative Mitras. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
