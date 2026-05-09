'use client';

import { useState } from 'react';
import {
  Menu,
  X,
  ChevronDown,
  Video,
  Globe,
  Palette,
  TrendingUp,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navLinks: Array<{ name: string; id?: string; href?: string }> = [
    { name: 'Home', id: 'home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', id: 'services' },
    { name: 'Join Us', href: '/join-us' },
    { name: 'FAQs', href: '/faqs' },
  ];

  const services = [
    { name: 'Campaign Design', href: '/services/campaign-design', icon: Palette },
    { name: 'Short Form Video Editing', href: '/services/short-form-video-editing', icon: Video },
    { name: 'Web Designing', href: '/services/web-designing', icon: Globe },
    { name: 'Branding', href: '/services/branding', icon: TrendingUp },
    { name: 'CGI', href: '/services/cgi', icon: Layers },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => scrollToSection('home')}
          >
            <img
              src="/assets/logo/Logo.png"
              alt="Creative Mitras Logo"
              className="w-10 h-10 md:w-14 md:h-14 object-contain"
            />
            {/* Hide brand name on mobile */}
            <div className="hidden md:block text-lg md:text-xl font-bold">
              <span className="text-gray-800">Your </span>
              <span className="text-blue-700">Idea's</span>
              <span className="text-gray-800"> creative </span>
              <span className="text-blue-700">Mitras</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 relative">
            {navLinks.map((link) =>
              link.name === 'Services' ? (
                <div
                  key="services"
                  className="relative group"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <button className="flex items-center gap-1 text-gray-700 hover:text-blue-700 font-medium transition">
                    Services <ChevronDown size={16} />
                  </button>

                  {/* Dropdown */}
                  <div
                    className={`absolute top-full left-0 mt-2 w-64 bg-white shadow-lg rounded-lg border border-gray-100 py-2 transition-all duration-200 ${
                      isServicesOpen
                        ? 'opacity-100 visible translate-y-0'
                        : 'opacity-0 invisible -translate-y-2'
                    }`}
                    onMouseEnter={() => setIsServicesOpen(true)}
                    onMouseLeave={() => setIsServicesOpen(false)}
                  >
                    {services.map((service, index) => (
                      <Link
                        key={index}
                        href={service.href}
                        className="flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 text-sm font-medium transition"
                      >
                        <service.icon size={18} />
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : link.href ? (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-700 font-medium transition"
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id!)}
                  className="text-gray-700 hover:text-blue-700 font-medium transition"
                >
                  {link.name}
                </button>
              )
            )}
          </nav>

          {/* Get in Touch Button */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-gradient-to-r from-blue-900 to-purple-900 hover:opacity-90 text-white rounded-full px-5 py-2"
            >
              Get in Touch →
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t space-y-3">
            {navLinks.map((link) =>
              link.name === 'Services' ? (
                <div key="services">
                  <div
                    className="flex items-center justify-between font-medium text-gray-700 py-2 cursor-pointer"
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                  >
                    <span>Services</span>
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${
                        isServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                  {isServicesOpen && (
                    <div className="ml-4 space-y-2">
                      {services.map((service, index) => (
                        <Link
                          key={index}
                          href={service.href}
                          className="flex items-center gap-3 text-gray-600 hover:text-blue-700 text-sm py-1"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <service.icon size={16} />
                          {service.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : link.href ? (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block w-full text-left text-gray-700 font-medium py-2 hover:text-blue-700 transition"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <button
                  key={link.id}
                  onClick={() => {
                    scrollToSection(link.id!);
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-700 font-medium py-2 hover:text-blue-700 transition"
                >
                  {link.name}
                </button>
              )
            )}
            <Button
              onClick={() => scrollToSection('contact')}
              className="w-full bg-gradient-to-r from-blue-900 to-purple-900 hover:opacity-90 text-white rounded-full mt-3"
            >
              Get in Touch →
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
