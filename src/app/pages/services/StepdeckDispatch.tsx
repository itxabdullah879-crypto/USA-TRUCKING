import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { CheckCircle2, TrendingUp } from "lucide-react";
import { SEOHead } from "../../components/SEOHead";

export function StepdeckDispatch() {
  const benefits = [
    "Specialized tall freight and oversized load expertise",
    "Access to premium-paying stepdeck loads",
    "Height clearance and routing specialists",
    "Permit and escort coordination when needed",
    "Dedicated stepdeck dispatcher",
    "Higher rates for specialized equipment"
  ];

  return (
    <div>
      <SEOHead
        title="Stepdeck Dispatch Services | 101 Solutions"
        description="Specialized stepdeck dispatch for tall and oversized freight. Expert routing, permit coordination, and top-paying loads. Call 101 Solutions."
        canonical="https://YOUR_DOMAIN/services/stepdeck"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Stepdeck Dispatch Services",
          "provider": { "@type": "Organization", "name": "101 Solutions" },
          "description": "Specialized stepdeck dispatch for tall and oversized freight. Expert routing, permit coordination, and top-paying loads.",
          "url": "https://YOUR_DOMAIN/services/stepdeck"
        }}
      />
      {/* Hero Section */}
      <section className="relative bg-[#0F172A] text-white min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1591768793355-74d75b5f24d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVwZGVjayUyMHRydWNrfGVufDF8fHx8MTc3NTA3Mjc2Mnww"
            alt="Stepdeck truck"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent" />
        </div>
        <div className="premium-container relative">
          <div className="max-w-6xl reveal-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 italic leading-tight uppercase tracking-tighter">
              Stepdeck Dispatch <span className="text-[#FACC15]">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-medium">
              Expert dispatch for stepdeck operators handling tall and oversized freight. We find loads that maximize your specialized equipment's earning potential nationwide.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-12 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-8 uppercase tracking-tighter">
              Stepdeck Specialists Who Know the Market
            </h2>
            <div className="w-24 h-1.5 bg-[#FACC15] mx-auto mb-10 rounded-full" />
            <div className="prose prose-xl max-w-none text-gray-700 space-y-8 leading-relaxed font-medium">
              <p>
                Stepdeck trailers are specialized equipment designed for tall freight that can't fit in a standard van but doesn't require a full flatbed. This specialization means higher rates – but only if you're working with dispatchers who know how to find and negotiate these premium loads.
              </p>
              <p>
                Our team understands height clearances, oversized load regulations, and which shippers consistently pay top dollar for stepdeck service. We handle all the complex routing and permit coordination so you can focus on safe, profitable hauling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="premium-section bg-gray-50 bg-geometric-shapes">
        <div className="premium-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">
              Specialized Stepdeck Support
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Why owner-operators trust our specialized stepdeck dispatch team for their heavy hauls.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-10 hover:shadow-2xl transition-all border-2 border-transparent hover:border-[#FACC15] group shadow-xl bg-white rounded-[2rem]">
                <div className="bg-[#1E40AF] text-white rounded-2xl p-4 w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <p className="text-[#0F172A] text-xl font-bold leading-relaxed">{benefit}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / Callout */}
      <section className="premium-section bg-white">
        <div className="premium-container max-w-5xl">
          <Card className="p-16 text-center border-none shadow-2xl bg-gray-50 rounded-[3rem] overflow-hidden relative group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FACC15] opacity-10 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
            <div className="text-7xl md:text-9xl font-black text-[#1E40AF] mb-4 tracking-tighter">5%</div>
            <h3 className="text-2xl md:text-4xl font-black text-[#0F172A] mb-6 uppercase tracking-tight">Per Load Dispatched</h3>
            <div className="bg-[#FACC15] text-[#0F172A] py-4 px-8 rounded-2xl inline-block mb-12 shadow-lg transform -rotate-1">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-6 h-6" />
                <span className="text-xl font-black">Typical RPM: $2.50 - $3.75+</span>
              </div>
            </div>
            <div className="block">
              <Link to="/get-started">
                <Button size="lg" variant="primary" className="px-16 py-8 text-xl w-full sm:w-auto hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  Get Started Today
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="premium-section bg-[#1E40AF] text-white overflow-hidden">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black mb-8 leading-tight italic tracking-tighter">
              Reach New Heights
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium leading-relaxed">
              Don't settle for standard rates on specialized equipment. Our stepdeck specialists are ready to secure your next high-paying oversized load.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-16 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                Secure My Next Load
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
