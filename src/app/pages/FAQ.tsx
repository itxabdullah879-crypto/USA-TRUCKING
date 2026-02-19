import { Link } from "react-router";
import { Button } from "../components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { SEOHead } from "../components/SEOHead";

export function FAQ() {
  const faqCategories = [
    {
      category: "Getting Started",
      questions: [
        {
          q: "Do you require a contract?",
          a: "No. We work on a load-by-load basis with no long-term contracts. You're free to stop using our services at any time without penalties or cancellation fees. We earn your business every single day."
        },
        {
          q: "What documents do I need to get started?",
          a: "You'll need your MC number, proof of insurance, W9, and basic truck information (equipment type, dimensions, weight capacity). We'll help you gather and organize everything needed."
        },
        {
          q: "How long does it take to get set up?",
          a: "Once we receive your documents, we can typically have you set up and ready for your first load within 24-48 hours. We'll handle all broker packet submissions and get you in the system quickly."
        },
        {
          q: "Can I try your service before committing?",
          a: "Absolutely! Since there are no contracts, you can try our service for a few loads and see if it's the right fit. Many drivers start with just one load to test us out."
        }
      ]
    },
    {
      category: "Pricing & Payment",
      questions: [
        {
          q: "How do you get paid?",
          a: "We take our percentage directly from the load payment. You only pay when you get paid. For example, on a $3,000 load with our 5% rate, we deduct $150 and you receive $2,850. There are no upfront costs or monthly fees."
        },
        {
          q: "Are there any hidden fees?",
          a: "Absolutely not. The percentage rate (5% for semi trucks, 7% for power only, 10% for hotshot) is all you pay. No setup fees, no monthly minimums, no cancellation fees, no hidden charges of any kind."
        },
        {
          q: "What if I use factoring?",
          a: "We work with all major factoring companies. Our fee is deducted before the invoice goes to your factor, so you're never charged twice. We can coordinate directly with your factoring company to ensure smooth processing."
        },
        {
          q: "Do you offer any discounts for multiple trucks?",
          a: "Yes! If you have 3 or more trucks, contact us directly to discuss fleet pricing. We offer volume discounts for fleet owners."
        }
      ]
    },
    {
      category: "Service Details",
      questions: [
        {
          q: "Do you work in all states?",
          a: "Yes, we dispatch loads across all 48 contiguous states. Whether you're running regional or coast-to-coast, we've got you covered."
        },
        {
          q: "Do you provide 24/7 support?",
          a: "Yes. Trucking doesn't stop at 5pm, and neither do we. We have dispatchers available around the clock for emergencies, urgent needs, and real-time support."
        },
        {
          q: "Will I have the same dispatcher every time?",
          a: "Yes! You'll be assigned a dedicated dispatcher who will get to know you, your truck, your preferred lanes, and your home location. This consistency leads to better load selection and higher earnings."
        },
        {
          q: "What if my dispatcher is sick or on vacation?",
          a: "We have backup dispatchers who can access your profile and preferences. You'll never be left without support, and we ensure a smooth handoff if your primary dispatcher is unavailable."
        }
      ]
    },
    {
      category: "Load Selection",
      questions: [
        {
          q: "Can I decline loads you find?",
          a: "Absolutely! We present loads based on your criteria, but the final decision is always yours. We'll never force you to take a load you're not comfortable with."
        },
        {
          q: "How do you find loads?",
          a: "We have access to multiple load boards, direct relationships with brokers and shippers, and a network of freight sources. We combine these to find the best-paying loads for your route and equipment."
        },
        {
          q: "Do you work with the same brokers repeatedly?",
          a: "Yes, we build long-term relationships with reliable, fast-paying brokers. This often gives us access to better loads and preferential rates that individual drivers might not get on their own."
        },
        {
          q: "What's your typical turnaround time for finding a load?",
          a: "It depends on your location and equipment, but we typically have options for you within a few hours. For popular lanes and equipment types, we often have loads lined up before you even finish your current delivery."
        }
      ]
    },
    {
      category: "Operations",
      questions: [
        {
          q: "Do you handle detention and layover pay?",
          a: "Yes! We track your detention time and submit claims to brokers for any delays. We also negotiate layover pay when applicable and ensure you're compensated fairly for your time."
        },
        {
          q: "What paperwork do you handle?",
          a: "We handle rate confirmations, proof of delivery collection, invoice creation and submission, detention claims, and all broker communication. You focus on driving; we handle the office work."
        },
        {
          q: "How do you communicate load details to me?",
          a: "We send all load details via your preferred method – text, email, or phone call. You'll receive pickup/delivery times, addresses, rate confirmation, and any special instructions."
        },
        {
          q: "What if something goes wrong with a load?",
          a: "We're here to help. Whether it's a scheduling issue, payment problem, or unexpected situation, we handle all communication with the broker and work to resolve issues quickly so you can keep moving."
        }
      ]
    },
    {
      category: "Equipment & Requirements",
      questions: [
        {
          q: "What types of trucks do you dispatch for?",
          a: "We dispatch for all major truck types: Semi trucks (flatbed, stepdeck, reefer, dry van), power only, and hotshot. If you have specialized equipment, contact us to discuss."
        },
        {
          q: "Do I need my own MC authority?",
          a: "Yes, you need your own operating authority (MC number) and insurance to work with us. If you're leased to a carrier, contact us to discuss options."
        },
        {
          q: "What insurance requirements do you have?",
          a: "Standard requirements are $1M liability, $100K cargo insurance, and current COI. Specific loads may require higher coverage, which we'll discuss before booking."
        }
      ]
    }
  ];

  return (
    <div>
      <SEOHead
        title="FAQ | Truck Dispatch Services – 101 Solutions"
        description="Answers to common questions about truck dispatch services, pricing, getting started, and how 101 Solutions works with owner-operators and small fleets."
        canonical="https://YOUR_DOMAIN/faq"
      />
      {/* Hero Section */}
      <section className="bg-[#0F172A] text-white min-h-[40vh] flex items-center">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-5xl mx-auto">
              Everything you need to know about our dispatch services. If you don't find your answer here, our team is available 24/7 to help.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container max-w-6xl">
          <div className="space-y-20">
            {faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex} className="reveal-up">
                <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-10 pb-4 border-b-4 border-[#FACC15] inline-block uppercase tracking-tighter">
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-6">
                  {category.questions.map((item, index) => (
                    <AccordionItem
                      key={index}
                      value={`${categoryIndex}-${index}`}
                      className="border-2 border-gray-100 rounded-[1.5rem] px-8 bg-white shadow-sm hover:shadow-md hover:border-[#FACC15] transition-all"
                    >
                      <AccordionTrigger className="text-left text-xl py-6 hover:text-[#1E40AF] font-bold no-underline">
                        {item.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-gray-700 text-lg leading-relaxed pt-2 pb-8">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="premium-section bg-gray-50 bg-geometric-shapes">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-6">
              Still Have Questions?
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-8 rounded-full" />
            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-medium leading-relaxed">
              We're here to help. Contact our expert team directly and we'll answer any questions you have about our process.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="primary" className="w-full sm:w-auto px-12 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  Contact Us Now
                </Button>
              </Link>
              <a href="tel:+1234567890">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto px-12 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  Call (123) 456-7890
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="premium-section bg-[#1E40AF] text-white overflow-hidden">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black mb-8 leading-tight italic">
              Ready to Get Started?
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium leading-relaxed">
              No contracts, no hidden fees, no risk. Try us out today and experience the difference of professional dispatch.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-16 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
