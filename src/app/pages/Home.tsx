import { useRef, useEffect } from "react";
import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Truck,
  Shield,
  Clock,
  FileText,
  DollarSign,
  Users,
  CheckCircle2,
  Phone,
  MessageCircle
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const services = [
    {
      name: "Flatbed",
      path: "/services/flatbed",
      icon: Truck,
      image: "/images/flatbed.jpg",
      description: "Heavy equipment & oversized loads"
    },
    {
      name: "Stepdeck",
      path: "/services/stepdeck",
      icon: Truck,
      image: "/images/stepdeck.jpg",
      description: "Tall freight & specialized cargo"
    },
    {
      name: "Reefer",
      path: "/services/reefer",
      icon: Truck,
      image: "/images/reefer.jpg",
      description: "Temperature-controlled freight"
    },
    {
      name: "Dry Van",
      path: "/services/dry-van",
      icon: Truck,
      image: "/images/dryvan.jpg",
      description: "General freight & consumer goods"
    },
    {
      name: "Power Only",
      path: "/services/power-only",
      icon: Truck,
      image: "/images/poweronly.jpg",
      description: "Pulling customer-owned trailers"
    },
    {
      name: "Hotshot",
      path: "/services/hotshot",
      icon: Truck,
      image: "/images/hotshot.jpg",
      description: "Time-sensitive expedited loads"
    },
  ];

  const features = [
    {
      icon: Users,
      title: "Dedicated Dispatcher",
      description: "Your own personal dispatcher who knows your preferences and equipment"
    },
    {
      icon: DollarSign,
      title: "Rate Negotiation",
      description: "Expert negotiators who maximize your revenue per mile"
    },
    {
      icon: FileText,
      title: "Paperwork Handling",
      description: "We manage all your dispatch paperwork and documentation"
    },
    {
      icon: Shield,
      title: "Broker Setup",
      description: "We handle carrier packets and broker relationships"
    },
    {
      icon: CheckCircle2,
      title: "Route Planning",
      description: "Optimized routes to minimize deadhead miles"
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock support whenever you need us"
    },
  ];

  const testimonials = [
    {
      name: "John Martinez",
      role: "Owner Operator",
      content: "Since switching to USA Truck Dispatch, my revenue per mile increased by 20%. They find me consistent high-paying loads.",
      rating: 5
    },
    {
      name: "Sarah Thompson",
      role: "Fleet Owner (8 Trucks)",
      content: "The transparency and professionalism are unmatched. They handle everything so I can focus on growing my business.",
      rating: 5
    },
    {
      name: "Mike Johnson",
      role: "Hotshot Driver",
      content: "Best decision I made was hiring a dispatch service. No more time wasted on load boards. Just drive and earn.",
      rating: 5
    },
  ];

  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation - Precise requirements
      const heroTl = gsap.timeline();

      heroTl.from(".hero-title", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out"
      })
        .from(".hero-desc", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        }, "-=0.8")
        .from(".hero-btn-anim", {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.7)"
        }, "-=0.6");

      // Trust Bar Animation (Simplified as it's handled by reveal-up/stagger if we add classes)
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-[#0F172A] text-white overflow-hidden min-h-[90vh] flex items-center">
        {/* Floating Background Gradient */}
        <div className="hero-gradient-bg" />

        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1734903251820-c781932299f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWVyaWNhbiUyMHNlbWklMjB0cnVjayUyMGhpZ2h3YXl8ZW58MXx8fHwxNzcxMDE0OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Semi truck on highway"
            className="w-full h-full object-cover opacity-40 parallax image-reveal"
            data-parallax-speed="0.15"
          />
          <div className="hero-overlay" />
        </div>
        <div className="relative z-10 premium-container" ref={heroRef}>
          <div className="max-w-5xl">
            <h1 className="hero-title text-animate text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic leading-tight text-white drop-shadow-md">
              Professional Truck Dispatch Services Across All 48 States
            </h1>
            <p className="hero-desc text-xl md:text-2xl text-gray-100 mb-10 drop-shadow-sm font-medium leading-relaxed max-w-3xl">
              We help owner-operators and fleet owners maximize profits with reliable, high-paying loads and 24/7 expert support.
            </p>
            <div className="button-group">
              <Link to="/get-started" className="w-full sm:w-auto hero-btn-anim">
                <Button size="lg" variant="primary" className="w-full sm:w-auto magnetic">
                  Get Started Today
                </Button>
              </Link>
              <a href="tel:+1234567890" className="w-full sm:w-auto hero-btn-anim">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto magnetic">
                  <Phone className="w-5 h-5 mr-2" />
                  Call Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-12 border-b trust-bar">
        <div className="premium-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center stagger-reveal">
            <div className="trust-item stagger-item">
              <div className="text-4xl font-bold text-[#1E40AF]">48</div>
              <div className="text-gray-600 font-semibold mt-1">States Covered</div>
            </div>
            <div className="trust-item stagger-item">
              <div className="text-4xl font-bold text-[#1E40AF]">24/7</div>
              <div className="text-gray-600 font-semibold mt-1">Support</div>
            </div>
            <div className="trust-item stagger-item">
              <div className="text-4xl font-bold text-[#1E40AF]">Dedicated</div>
              <div className="text-gray-600 font-semibold mt-1">Dispatchers</div>
            </div>
            <div className="trust-item stagger-item">
              <div className="text-4xl font-bold text-[#1E40AF]">No</div>
              <div className="text-gray-600 font-semibold mt-1">Forced Contracts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="premium-section bg-gray-50 bg-radial-gradient relative overflow-hidden services-section" ref={servicesRef}>
        {/* Decorative Background Elements */}
        <div className="decorative-blob blob-secondary w-[400px] h-[400px] md:w-[600px] md:h-[600px] -top-32 -left-32" />
        <div className="decorative-blob blob-accent w-[300px] h-[300px] md:w-[500px] md:h-[500px] top-1/4 -right-24" />
        <div className="decorative-blob blob-primary w-[350px] h-[350px] md:w-[550px] md:h-[550px] bottom-0 left-1/3 opacity-30 md:opacity-100" />

        <div className="premium-container relative z-10">
          <div className="reveal-up text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Our Dispatch Services
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Specialized dispatch solutions tailored for every truck type and route preference.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 stagger-reveal services-grid">
            {services.map((service) => (
              <Link key={service.path} to={service.path} className="service-card group stagger-item">
                <Card className="h-full border-2 p-0 shadow-sm card">
                  <div className="card-image relative overflow-hidden">
                    <img src={service.image} alt={service.name} className="service-card-img" />
                    <div className="service-card-overlay" />
                  </div>
                  <div className="card-content">
                    <div className="service-icon-container mb-2">
                      <service.icon className="w-7 h-7 text-[#1E40AF]" />
                    </div>
                    <h3 className="text-xl font-bold mb-1 group-hover:text-[#1E40AF] transition-colors">{service.name}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{service.description}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Snapshot */}
      <section className="premium-section bg-white bg-geometric-shapes" ref={pricingRef}>
        <div className="premium-container">
          <div className="reveal-up text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Transparent Pricing
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              No hidden fees. No setup costs. We only win when you win.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 stagger-reveal">
            <Card className="pricing-card stagger-item p-10 text-center border-2 border-[#E2E8F0] hover:border-[#FACC15]">
              <div className="text-6xl font-black text-[#1E40AF] mb-4 pricing-stat" data-target="5">5%</div>
              <h3 className="text-2xl font-bold mb-4 text-[#0F172A]">Semi Trucks</h3>
              <p className="text-gray-600 text-lg">Per load dispatched</p>
            </Card>
            <Card className="pricing-card stagger-item p-10 text-center border-x-2 border-y-4 border-[#1E40AF] shadow-xl relative scale-105 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FACC15] text-[#000] px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">Most Popular</div>
              <div className="text-6xl font-black text-[#1E40AF] mb-4 pricing-stat" data-target="7">7%</div>
              <h3 className="text-2xl font-bold mb-4 text-[#0F172A]">Power Only</h3>
              <p className="text-gray-600 text-lg">Per load dispatched</p>
            </Card>
            <Card className="pricing-card stagger-item p-10 text-center border-2 border-[#E2E8F0] hover:border-[#FACC15]">
              <div className="text-6xl font-black text-[#1E40AF] mb-4 pricing-stat" data-target="10">10%</div>
              <h3 className="text-2xl font-bold mb-4 text-[#0F172A]">Hotshot</h3>
              <p className="text-gray-600 text-lg">Per load dispatched</p>
            </Card>
          </div>
          <div className="text-center mt-12 reveal-up">
            <div className="inline-flex items-center bg-[#FACC15] text-[#0F172A] px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform magnetic">
              <CheckCircle2 className="w-6 h-6 mr-3 text-[#1E40AF]" />
              No Hidden Fees - Cancel Anytime
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="premium-section bg-gray-50 bg-radial-gradient" ref={featuresRef}>
        <div className="premium-container">
          <div className="reveal-up text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              Why Choose USA Truck Dispatch?
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We handle the logistics and paperwork so you can stay focused on the road.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 stagger-reveal">
            {features.map((feature, index) => (
              <div key={index} className="feature-item stagger-item flex flex-col items-center text-center group p-6">
                <div className="bg-[#1E40AF] text-white rounded-2xl p-5 mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <feature.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-[#1E40AF] transition-colors">{feature.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="premium-section bg-white" ref={testimonialsRef}>
        <div className="premium-container">
          <div className="reveal-up text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-4">
              What Our Drivers Say
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600">
              Trusted by hundreds of independent drivers and fleet owners nationwide.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-reveal">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="testimonial-card stagger-item p-8 border-2 hover:border-[#FACC15] transition-all">
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-[#FACC15] fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 text-lg mb-8 italic leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#1E40AF]/10 flex items-center justify-center font-bold text-[#1E40AF] text-lg">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-bold text-[#0F172A] text-lg">{testimonial.name}</div>
                    <div className="text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="premium-section bg-[#1E40AF] text-white overflow-hidden">
        {/* Parallax Background Truck */}
        <div className="absolute inset-0 opacity-10 parallax" data-parallax-speed="-0.1">
          <Truck className="w-96 h-96 absolute -bottom-20 -right-20 rotate-12" />
        </div>

        <div className="relative z-10 premium-container text-center">
          <div className="reveal-up">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 drop-shadow-md leading-tight">
              Start Earning More Today
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium max-w-4xl mx-auto">
              Join hundreds of satisfied drivers who trust us with their dispatch needs. No forced contracts, just high-paying loads.
            </p>
            <div className="button-group justify-center">
              <Link to="/get-started" className="w-full sm:w-auto">
                <Button size="lg" variant="primary" className="w-full sm:w-auto px-12 magnetic">
                  Get Started Now
                </Button>
              </Link>
              <a href="tel:+1234567890" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto magnetic">
                  <Phone className="w-5 h-5 mr-2" />
                  (123) 456-7890
                </Button>
              </a>
              <a href="https://wa.me/1234567890" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto magnetic">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
