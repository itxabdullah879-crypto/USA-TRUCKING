import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { CheckCircle2, TrendingUp, DollarSign } from "lucide-react";
import { SEOHead } from "../../components/SEOHead";

export function SemiTruckDispatch() {
  const benefits = [
    "Access to nationwide load boards and broker networks",
    "Expert rate negotiation for maximum RPM",
    "All paperwork and documentation handled",
    "24/7 support for on-road issues",
    "Route optimization to minimize deadhead",
    "Dedicated dispatcher who knows your truck"
  ];

  const faqs = [
    {
      q: "What's the typical RPM for semi trucks?",
      a: "Depending on equipment and lane, semi trucks typically earn $2.00-$3.50 per mile. We focus on getting you on the higher end of this range through expert negotiation."
    },
    {
      q: "Do you dispatch for all semi truck types?",
      a: "Yes! We dispatch for flatbed, stepdeck, reefer, dry van, and other specialized semi truck equipment."
    },
    {
      q: "How quickly can I get my first load?",
      a: "Once you're set up (usually 24-48 hours), we can often find your first load within hours, depending on your location and equipment."
    }
  ];

  return (
    <div>
      <SEOHead
        title="Truck Dispatch Services for Owner-Operators | 101 Solutions"
        description="Professional semi truck dispatch for owner-operators and small fleets. We book loads, negotiate rates, and handle paperwork across all 48 states. Call 101 Solutions."
        canonical="https://YOUR_DOMAIN/services/semi-truck"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Truck Dispatch Services for Owner-Operators",
          "provider": { "@type": "Organization", "name": "101 Solutions" },
          "description": "Professional semi truck dispatch for owner-operators and small fleets. We book loads, negotiate rates, and handle paperwork across all 48 states.",
          "url": "https://YOUR_DOMAIN/services/semi-truck"
        }}
      />
      {/* Hero Section */}
      <section className="relative bg-[#0F172A] text-white min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1734903251820-c781932299f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWVyaWNhbiUyMHNlbWklMjB0cnVjayUyMGhpZ2h3YXl8ZW58MXx8fHwxNzcxMDE0OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Semi truck"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent" />
        </div>
        <div className="premium-container relative">
          <div className="max-w-6xl reveal-up">
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 italic leading-tight uppercase tracking-tighter">
              Truck Dispatch <span className="text-[#FACC15]">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-medium">
              Professional dispatch for all semi truck types. We handle the complex logistics so you can focus on safe driving and maximizing your on-road earnings.
            </p>
            <div className="button-group">
              <Link to="/get-started">
                <Button size="lg" variant="primary" className="px-12 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  Get Started Now
                </Button>
              </Link>
              <Link to="/pricing">
                <Button size="lg" variant="secondary" className="px-12 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="reveal-up">
              <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-8 uppercase tracking-tighter">
                Maximize Your Semi Truck Earnings
              </h2>
              <div className="w-24 h-2 bg-[#FACC15] mb-10 rounded-full" />
              <div className="prose prose-lg text-gray-700 space-y-6 leading-relaxed font-medium">
                <p>
                  Running a semi truck requires constant attention to load selection, rate negotiation, and route planning. Our experienced dispatch team takes care of all these details while you focus on safe, efficient driving.
                </p>
                <p>
                  We work with semi truck operators running flatbed, stepdeck, reefer, dry van, and specialized equipment. Whether you're an owner-operator with one truck or a fleet owner with multiple units, we provide dedicated dispatch services tailored to your needs.
                </p>
              </div>
            </div>
            <div className="relative group reveal-up">
              <div className="absolute -inset-4 bg-[#FACC15] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity rounded-[3rem]" />
              <img
                src="https://images.unsplash.com/photo-1638636206910-49cdd0af6d3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cnVjayUyMGZsZWV0JTIwcGFya2luZ3xlbnwxfHx8fDE3NzA5NTA2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Truck fleet"
                className="relative rounded-[2.5rem] shadow-2xl z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="premium-section bg-gray-50 bg-geometric-shapes">
        <div className="premium-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-6xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">
              The Semi Truck Advantage
            </h2>
            <div className="w-32 h-2 bg-[#FACC15] mx-auto mb-8 rounded-full" />
            <p className="text-xl text-gray-600 max-w-5xl mx-auto leading-relaxed font-medium">
              We provide the tools and support you need to turn your truck into a high-profit machine.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-10 hover:shadow-2xl transition-all border-none shadow-xl bg-white rounded-[2.5rem] group reveal-up">
                <div className="bg-[#1E40AF] text-white rounded-[1.5rem] p-5 w-20 h-20 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-lg">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <p className="text-[#0F172A] text-xl font-bold leading-tight uppercase tracking-tight">{benefit}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Callout */}
      <section className="premium-section bg-white">
        <div className="premium-container max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600 font-medium italic">
              * Only pay when you get paid - Zero hidden costs
            </p>
          </div>
          <Card className="p-16 text-center border-none shadow-2xl bg-[#0F172A] text-white rounded-[4rem] overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FACC15] opacity-10 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-150" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#1E40AF] opacity-10 rounded-full -ml-32 -mb-32 transition-transform group-hover:scale-150" />

            <div className="relative z-10">
              <div className="text-8xl md:text-[10rem] font-black text-[#FACC15] mb-4 tracking-tighter italic">5%</div>
              <h3 className="text-3xl md:text-5xl font-black mb-10 uppercase tracking-tight">Per Load Dispatched</h3>

              <div className="bg-[#1E40AF] text-white py-4 px-10 rounded-2xl inline-block mb-12 shadow-xl transform rotate-1">
                <div className="flex items-center space-x-4">
                  <TrendingUp className="w-8 h-8 text-[#FACC15]" />
                  <span className="text-2xl font-black italic">Typical RPM: $2.00 - $3.50</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-left max-w-2xl mx-auto mb-16">
                <div className="flex items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                  <CheckCircle2 className="w-6 h-6 text-[#FACC15] mr-4 flex-shrink-0" />
                  <span className="text-xl font-bold">Dedicated dispatcher</span>
                </div>
                <div className="flex items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                  <CheckCircle2 className="w-6 h-6 text-[#FACC15] mr-4 flex-shrink-0" />
                  <span className="text-xl font-bold">24/7 support</span>
                </div>
                <div className="flex items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                  <CheckCircle2 className="w-6 h-6 text-[#FACC15] mr-4 flex-shrink-0" />
                  <span className="text-xl font-bold">All paperwork handled</span>
                </div>
                <div className="flex items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                  <CheckCircle2 className="w-6 h-6 text-[#FACC15] mr-4 flex-shrink-0" />
                  <span className="text-xl font-bold">No contracts required</span>
                </div>
              </div>

              <Link to="/get-started">
                <Button size="lg" variant="primary" className="px-20 py-10 text-2xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  Launch My Partnership
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="premium-section bg-gray-50 bg-radial-gradient">
        <div className="premium-container max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-8 uppercase tracking-tighter">
              Common Questions
            </h2>
            <div className="w-24 h-1.5 bg-[#FACC15] mx-auto rounded-full" />
          </div>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-10 border-none shadow-xl bg-white rounded-[2rem] hover:shadow-2xl transition-all reveal-up">
                <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter flex items-center">
                  <span className="w-10 h-10 bg-[#1E40AF] text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold shadow-lg">Q</span>
                  {faq.q}
                </h3>
                <p className="text-gray-700 text-xl leading-relaxed font-medium pl-14 border-l-4 border-gray-100 ml-5">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="premium-section bg-[#1E40AF] text-white overflow-hidden">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-6xl lg:text-8xl font-black mb-8 leading-tight italic tracking-tighter uppercase">
              Drive Towards Profit
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium leading-relaxed">
              Experience the difference of a dedicated dispatch partner. More miles, better rates, and absolute zero stress.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-20 py-10 text-2xl">
                Launch My Partnership
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
