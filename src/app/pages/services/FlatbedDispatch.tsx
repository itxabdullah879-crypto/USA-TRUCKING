import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { Card } from "../../components/ui/card";
import { CheckCircle2, TrendingUp } from "lucide-react";
import { SEOHead } from "../../components/SEOHead";

export function FlatbedDispatch() {
  const benefits = [
    "Specialized in heavy equipment and construction loads",
    "Expert knowledge of securing and tarping requirements",
    "Access to high-paying oversized load opportunities",
    "Route planning for weight restrictions and permits",
    "Dedicated flatbed dispatcher",
    "Higher RPM potential with specialized freight"
  ];

  return (
    <div>
      <SEOHead
        title="Flatbed Dispatch Services | 101 Solutions"
        description="Expert flatbed dispatch for owner-operators. We book heavy equipment, oversized, and construction loads with top-paying brokers. Call 101 Solutions."
        canonical="https://YOUR_DOMAIN/services/flatbed"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Flatbed Dispatch Services",
          "provider": { "@type": "Organization", "name": "101 Solutions" },
          "description": "Expert flatbed dispatch for owner-operators. We book heavy equipment, oversized, and construction loads with top-paying brokers.",
          "url": "https://YOUR_DOMAIN/services/flatbed"
        }}
      />
      {/* Hero Section */}
      <section className="relative bg-[#0F172A] text-white min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1767696674746-14d4d6a3ec48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbGF0YmVkJTIwdHJ1Y2slMjB0cmFuc3BvcnR8ZW58MXx8fHwxNzcxMDE0OTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Flatbed truck"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/80 to-transparent" />
        </div>
        <div className="premium-container relative">
          <div className="max-w-6xl reveal-up">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 italic leading-tight uppercase tracking-tighter">
              Flatbed Dispatch <span className="text-[#FACC15]">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-medium">
              Specialized dispatch for flatbed operators. We understand the unique challenges of flatbed freight and find you the highest-paying loads nationwide.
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
              Flatbed Expertise That Pays Off
            </h2>
            <div className="w-24 h-1.5 bg-[#FACC15] mx-auto mb-10 rounded-full" />
            <div className="prose prose-xl max-w-none text-gray-700 space-y-8 leading-relaxed font-medium">
              <p>
                Flatbed freight requires specialized knowledge – from understanding load securement regulations to knowing which brokers pay premium rates for heavy equipment transport. Our dispatchers are flatbed specialists who know this market inside and out.
              </p>
              <p>
                We work with construction companies, manufacturers, and steel mills to find high-value loads that maximize your earning potential. Whether you're hauling machinery, building materials, or specialized equipment, we find loads that pay what your expertise is worth.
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
              The Flatbed Advantage
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Why owner-operators choose our specialized flatbed dispatch team.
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
                <span className="text-xl font-black">Typical RPM: $2.50 - $3.50+</span>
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
              Ready to Haul Higher Pay?
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium leading-relaxed">
              Join the construction and heavy equipment transport leaders. Our flatbed specialists are ready to secure your next high-paying load.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-16 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                Get My First Load Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
