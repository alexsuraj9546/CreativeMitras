// creativeMitras2/data/servicesData.ts

// Define the interface/Type for better TypeScript usage (optional but recommended)
export interface Service {
  logo: string;
  title: string;
  description: string;
  slug: string;
}

export const services: Service[] = [
  {
    logo: '/assets/Logos/campaign logo.png',
    title: 'Campaign Design',
    description: 'Build brands and create lasting impressions with cohesive communication starter.',
    slug: 'campaign-design'
  },
  {
    logo: '/assets/Logos/short.png',
    title: 'Short Form Video Editing',
    description: 'Engage your audience with audience-hooked content formatted for platforms.',
    slug: 'short-form-video-editing'
  },
  {
    logo: '/assets/Logos/web icon.png',
    title: 'Web Designing',
    description: 'Elevating your brands online presence with additional clicks effectively.',
    slug: 'web-designing'
  },
  {
    logo: '/assets/Logos/Branding.png',
    title: 'Branding',
    description: 'Build your identity visually recognizable and memorable.',
    slug: 'branding'
  },
  {
    logo: '/assets/Logos/CGI.png',
    title: 'CGI',
    description: 'Increase your social media engagement and attract new clients.',
    slug: 'cgi'
  }
];

// export default services; // यदि आप सिर्फ़ एक ही चीज़ एक्सपोर्ट कर रहे हैं