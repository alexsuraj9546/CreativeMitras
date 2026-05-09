'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { FaInstagram } from 'react-icons/fa';

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const team = [
    { name: 'Rahul', img: '/assets/team/Rahul.png', insta: 'https://instagram.com/rahul' },
    { name: 'Suraj', img: '/assets/team/Suraj.png', insta: 'https://instagram.com/suraj' },
    { name: 'Abhishek', img: '/assets/team/abhishek.png', insta: 'https://instagram.com/abhishek' },
    { name: 'Gaurav', img: '/assets/team/gaurav.png', insta: 'https://instagram.com/gaurav' },
    { name: 'Suman', img: '/assets/team/suman.png', insta: 'https://instagram.com/suman' },
    { name: 'Shashi', img: '/assets/team/shashi.png', insta: 'https://instagram.com/shashi' },
  ];

  return (
    <section className="pt-24 md:pt-32 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Section */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="text-gray-900">Helping brands</span>
              <br />
              <span className="bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
                create viral stories
              </span>
              <br />
              <span className="text-gray-900">with Creative Mitras</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Our team of creative experts turns your ideas into content that inspires, engages, and grows your audience.
            </p>

            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-gradient-to-r from-blue-900 to-purple-900 hover:opacity-90 text-base md:text-lg px-6 md:px-8 py-4 md:py-6 h-auto"
            >
              Get in Touch →
            </Button>
          </div>

          {/* Right Section – Team Grid */}
          <div className="order-1 lg:order-2 relative flex flex-wrap justify-center gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="relative group w-32 sm:w-36 md:w-40"
              >
                {/* Team Image */}
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-auto rounded-2xl shadow-md transition-transform duration-300"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/50 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={member.insta}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white text-sm sm:text-base font-medium hover:text-pink-400"
                  >
                    <FaInstagram className="text-lg sm:text-xl" />
                    @{member.name}
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
