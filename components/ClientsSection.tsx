'use client';

import { motion } from 'framer-motion';

const clients = [
  { img: '/assets/logo/studentahar.png', name: 'Student Ahar' },
  { img: '/assets/logo/Aahar cafe.png', name: 'Aahar Café' },
  { img: '/assets/logo/dhenu honda.png', name: 'Dhenu Automobiles' },
  { img: '/assets/logo/bhindi burns.png', name: 'Bhindi Burn' },
  { img: '/assets/logo/unique.png', name: 'Unique Enterprises' },
  { img: '/assets/logo/AgriMarket logo.png', name: 'AgriMarket' },
];

export default function ClientsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-white mb-20"
        >
          Clients We’ve Worked With
        </motion.h2>

        {/* Marquee */}
        <div className="relative w-full overflow-hidden">
          <motion.div
            className="flex gap-20 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              duration: 25,
              ease: 'linear',
            }}
          >
            {[...clients, ...clients].map((client, index) => (
              <div key={index} className="text-center w-48 flex-shrink-0">

                {/* Circle Logo */}
                <div className="mx-auto mb-6 w-36 h-36 rounded-full bg-white flex items-center justify-center
                  shadow-2xl transition-all duration-300
                  hover:scale-110 hover:shadow-blue-500/40">

                  <img
                    src={client.img}
                    alt={client.name}
                    className="max-w-[78%] max-h-[78%] object-contain"
                  />
                </div>

                {/* Name */}
                <p className="text-lg font-semibold text-white">
                  {client.name}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
