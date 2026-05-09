// components/ServicesSection.tsx

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { services } from "../data/servicesData";

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-6 md:gap-x-8">
          {services.map((service, index) => (
            <Link key={index} href={`/services/${service.slug}`}>

              {/* Card */}
              <div
                className="group text-center p-5 rounded-xl bg-white h-full
                           border-2 border-transparent
                           shadow-md hover:shadow-xl
                           transition-all duration-500
                           hover:-translate-y-1 hover:border-blue-500 cursor-pointer"
              >

                {/* Logo Area */}
                <div className="mb-4 flex items-center justify-center">
                  <div
                    className="relative flex items-center justify-center
                               h-20 w-20 md:h-24 md:w-24"
                  >
                    <Image
                      src={service.logo}
                      alt={`${service.title} logo`}
                      fill
                      sizes="(max-width: 768px) 80px, 96px"
                      className="
                        object-contain
                        mix-blend-multiply
                        transition-all duration-700 ease-in-out
                        group-hover:scale-110
                        group-hover:rotate-1
                        group-hover:drop-shadow-[0_0_20px_rgba(59,130,246,0.85)]
                      "
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-sm md:text-lg font-bold text-gray-900 mb-2
                               transition-colors duration-500
                               group-hover:text-blue-600">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {service.description}
                </p>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
