// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { services } from '../../../data/servicesData';

// Import all service components
import CampaignDesign from '../../../components/services/CampaignDesign';
import ShortFormVideoEditing from '../../../components/services/ShortFormVideoEditing';
import WebDesigning from '../../../components/services/WebDesigning';
import Branding from '../../../components/services/Branding';
import CGI from '../../../components/services/CGI';

// Import Header, ContactSection, and Footer
import Header from '../../../components/Header';
import ContactSection from '../../../components/ContactSection';
import Footer from '../../../components/Footer';

export async function generateStaticParams() {
  if (!services || services.length === 0) {
      console.warn("Services data is empty. Check the import path for servicesData.");
      return [];
  }
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Dynamic Component Mapping
const ServiceComponents: { [key: string]: React.FC<{ data: any }> } = {
    'campaign-design': CampaignDesign,
    'short-form-video-editing': ShortFormVideoEditing,
    'web-designing': WebDesigning,
    'branding': Branding,
    'cgi': CGI,
};

// Define props for the page component
interface ServicePageProps {
  params: {
    slug: string;
  };
}

export default function ServicePage({ params }: ServicePageProps) {
  const { slug } = params;

  // Find the service that matches the slug
  const service = services.find(s => s.slug === slug);

  // Dynamic Component Selection
  const SpecificServiceComponent = ServiceComponents[slug];

   if (!service || !SpecificServiceComponent) {
     // If no service found or component missing, show 404 page
     notFound(); 
   }
 
  return (
     <div className="flex flex-col min-h-screen">
        <Header />
        
        {/* Main content with top padding for fixed header */}
        <main className="flex-grow pt-20">
          {/* Load the specific component for the service slug */}
          <SpecificServiceComponent data={service} />
          
          {/* Common Contact Form */}
          <ContactSection />
        </main>
        
        {/* Footer */}
        <Footer />
     </div>
   );
}
