'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export default function FAQs() {
  const faqs = [
    {
      category: 'General',
      questions: [
        {
          question: 'What is Creative Mitras?',
          answer: 'Creative Mitras is a full-service creative agency specializing in campaign design, short-form video editing, web design, branding, and 3D CGI services. We help brands create viral content and build engaging audiences.'
        },
        {
          question: 'How long have you been in the industry?',
          answer: 'Creative Mitras has been delivering high-quality creative solutions for over 5 years, with a track record of successful projects for 100+ satisfied clients.'
        },
        {
          question: 'What makes Creative Mitras different from other agencies?',
          answer: 'We combine creative expertise with data-driven strategies to create content that not only looks great but also drives real business results. Our team stays on top of trends and delivers with speed and quality.'
        },
        {
          question: 'Do you work with startups and small businesses?',
          answer: 'Yes! We work with businesses of all sizes, from startups to established brands. We offer flexible packages to suit different budgets and needs.'
        }
      ]
    },
    {
      category: 'Services',
      questions: [
        {
          question: 'What services do you offer?',
          answer: 'We offer: Campaign Design, Short Form Video Editing, Web Designing, Branding, and 3D CGI services. Each service can be customized to meet your specific needs.'
        },
        {
          question: 'Can I combine multiple services in one project?',
          answer: 'Absolutely! Many of our clients use multiple services for integrated campaigns. We offer package deals for combined services.'
        },
        {
          question: 'Do you offer ongoing/retainer services?',
          answer: 'Yes, we offer retainer packages for clients who need continuous content creation, management, or design work. This provides flexibility and cost savings.'
        },
        {
          question: 'Can you handle large-scale projects?',
          answer: 'Yes, we have the capability to handle projects of any scale. For larger projects, we build dedicated teams to ensure quality and timely delivery.'
        }
      ]
    },
    {
      category: 'Process & Timeline',
      questions: [
        {
          question: 'How long does a typical project take?',
          answer: 'Timeline varies based on project complexity. Short-form videos: 5-7 days. Website design: 4-6 weeks. Branding: 6-8 weeks. We provide detailed timelines with each proposal.'
        },
        {
          question: 'What is your project process?',
          answer: 'Our process includes: Discovery & Planning → Design/Strategy → Development/Creation → Review & Feedback → Revisions → Final Delivery. We keep you involved at each stage.'
        },
        {
          question: 'Can you expedite the project timeline?',
          answer: 'Yes, we offer rush services for additional fees. Priority projects are handled by our team to maintain quality while meeting tight deadlines.'
        },
        {
          question: 'How many revisions are included?',
          answer: 'Revision limits vary by service package. Typically, 2-3 rounds of revisions are included. Additional revisions are charged separately.'
        }
      ]
    },
    {
      category: 'Pricing & Payment',
      questions: [
        {
          question: 'How much do your services cost?',
          answer: 'Pricing varies based on project scope, complexity, and your specific needs. We provide custom quotes after understanding your requirements. Contact us for a personalized proposal.'
        },
        {
          question: 'Do you offer package deals?',
          answer: 'Yes! We offer bundled packages that provide better value when combining multiple services. Our team can help you find the right package for your needs.'
        },
        {
          question: 'What are your payment terms?',
          answer: 'Typically: 50% upfront to begin work, 50% on completion. Custom payment schedules can be arranged for larger projects.'
        },
        {
          question: 'Do you accept all payment methods?',
          answer: 'We accept bank transfers, online payments, credit cards, and other popular payment methods. We work out the most convenient option for your situation.'
        }
      ]
    },
    {
      category: 'Policies',
      questions: [
        {
          question: 'What is your refund policy?',
          answer: 'We offer refunds within 7 days of project completion if work doesn\'t meet agreed specifications or quality standards. Please see our full Refund Policy for details.'
        },
        {
          question: 'Can I cancel my project?',
          answer: 'Yes, cancellations are possible. Refunds depend on the project stage. Projects not yet started are fully refundable. Projects in progress may have partial refunds.'
        },
        {
          question: 'Do you offer guarantees?',
          answer: 'We guarantee quality work that meets our professional standards and your agreed specifications. We also guarantee on-time delivery or work with you to adjust timelines.'
        },
        {
          question: 'What about intellectual property?',
          answer: 'Upon full payment, all work created is your intellectual property. We retain the right to use examples in our portfolio (unless confidentiality is required).'
        }
      ]
    },
    {
      category: 'Getting Started',
      questions: [
        {
          question: 'How do I get started?',
          answer: 'Simply fill out our contact form, describe your project, and we\'ll get back to you within 24 hours with a proposal and timeline.'
        },
        {
          question: 'Do you require a contract?',
          answer: 'Yes, we use a standard project agreement that outlines scope, timeline, pricing, and terms. This protects both parties and ensures clarity.'
        },
        {
          question: 'How do you gather project requirements?',
          answer: 'We schedule a discovery call to understand your goals, brand, audience, and vision. We ask detailed questions to ensure we deliver exactly what you need.'
        },
        {
          question: 'Can I see samples of your work?',
          answer: 'Yes! We have a portfolio section on our website showcasing various projects. You can also request case studies relevant to your industry.'
        }
      ]
    },
    {
      category: 'Support & Communication',
      questions: [
        {
          question: 'How will we communicate during the project?',
          answer: 'We communicate via email, WhatsApp, and scheduled calls. You\'ll have a dedicated point of contact who updates you on progress and gathers feedback.'
        },
        {
          question: 'What if I\'m not satisfied with the work?',
          answer: 'We offer revision rounds to ensure satisfaction. If issues remain unresolved, we work toward a solution or discuss alternative options.'
        },
        {
          question: 'Do you provide training or handover for the deliverables?',
          answer: 'Yes, for web projects and complex deliverables, we provide documentation and walkthroughs. We can also offer training sessions for additional fees.'
        },
        {
          question: 'Can I get support after project delivery?',
          answer: 'Absolutely! We offer ongoing support packages for websites and digital products. Feel free to contact us for any questions or minor adjustments.'
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-b from-blue-900 to-blue-800 text-white">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-blue-100">
              Find answers to common questions about our services and process
            </p>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
          <div className="max-w-4xl mx-auto">
            {faqs.map((section, sectionIndex) => (
              <div key={sectionIndex} className="mb-12">
                <h2 className="text-3xl font-bold text-blue-900 mb-6">{section.category}</h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {section.questions.map((faq, questionIndex) => (
                    <AccordionItem
                      key={questionIndex}
                      value={`${sectionIndex}-${questionIndex}`}
                      className="border border-gray-200 rounded-lg px-6 data-[state=open]:border-blue-500 data-[state=open]:bg-blue-50 transition-all"
                    >
                      <AccordionTrigger className="text-left font-semibold text-blue-900 hover:text-blue-700 py-4">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 leading-relaxed pb-4">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gradient-to-r from-blue-900 to-purple-900 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Still have questions?</h2>
            <p className="text-xl text-blue-100 mb-8">Don't hesitate to reach out to our team. We're here to help!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/join-us"
                className="inline-block px-8 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition"
              >
                Contact Us
              </a>
              <a
                href="https://wa.me/919234998010"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
