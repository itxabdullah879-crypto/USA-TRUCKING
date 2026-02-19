import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";
import { SEOHead } from "../components/SEOHead";

export function AboutUs() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To empower truck drivers and fleet owners with professional dispatch services that maximize their earning potential while minimizing their workload."
    },
    {
      icon: Users,
      title: "Driver-Focused",
      description: "Every decision we make is centered around what's best for our drivers. Your success is our success."
    },
    {
      icon: Award,
      title: "Industry Expertise",
      description: "Our team brings decades of combined experience in logistics, freight brokering, and truck dispatch operations."
    },
    {
      icon: TrendingUp,
      title: "Growth Partnership",
      description: "We're not just a service provider – we're your partner in building a sustainable, profitable trucking business."
    }
  ];

  const stats = [
    { number: "10+", label: "Years Experience" },
    { number: "500+", label: "Active Drivers" },
    { number: "10K+", label: "Loads Dispatched" },
    { number: "48", label: "States Covered" }
  ];

  return (
    <div>
      <SEOHead
        title="About 101 Solutions | Truck Dispatch Company"
        description="Learn about 101 Solutions, a truck dispatch company built by truckers for truckers. Serving owner-operators and small fleets across all 48 states."
        canonical="https://YOUR_DOMAIN/about"
      />
      {/* Hero Section */}
      <section className="bg-[#0F172A] text-white min-h-[40vh] flex items-center relative overflow-hidden">
        <div className="hero-gradient-bg opacity-30" />
        <div className="premium-container relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic text-animate">
              About 101 Solutions
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed reveal-up">
              Professional dispatch services built by truckers, for truckers. We understand the road because we've been there.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-8 text-center uppercase tracking-tighter italic text-animate">Our Story</h2>
            <div className="w-24 h-1.5 bg-[#FACC15] mx-auto mb-10 rounded-full reveal-up" />
            <div className="prose prose-xl max-w-none text-gray-700 space-y-8 leading-relaxed reveal-up">
              <p>
                101 Solutions was founded by former truck drivers who understood the daily challenges of finding good loads, negotiating fair rates, and managing the endless paperwork that comes with being an owner-operator.
              </p>
              <p>
                After years on the road, we realized that drivers shouldn't have to choose between driving their trucks and running their business. That's when we decided to create a dispatch service that would handle the business side so drivers could focus on what they do best – driving.
              </p>
              <p>
                Today, we proudly serve hundreds of owner-operators and fleet owners across all 48 states. Our experienced dispatchers work around the clock to find the best loads, negotiate top rates, and handle all the paperwork and communication with brokers.
              </p>
              <p className="font-bold text-[#1E40AF] text-2xl pt-4 border-t border-gray-100">
                We're not just a dispatch service – we're your partner in building a successful, sustainable trucking business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="premium-section bg-gray-50 bg-geometric-shapes">
        <div className="premium-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-4 text-animate">
              Our Values & Approach
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full reveal-up" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed reveal-up">
              Integrity, transparency, and a driver-first mindset govern everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 stagger-reveal">
            {values.map((value, index) => (
              <Card key={index} className="stagger-item p-10 hover:shadow-xl transition-all border-2 border-transparent hover:border-[#FACC15] group">
                <div className="flex items-start space-x-6">
                  <div className="bg-[#1E40AF] text-white rounded-2xl p-4 flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <value.icon className="w-10 h-10" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#0F172A] mb-3 group-hover:text-[#1E40AF] transition-colors">{value.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="premium-section bg-[#1E40AF] text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 parallax" data-parallax-speed="-0.1">
          <TrendingUp className="w-96 h-96 absolute -top-20 -left-20" />
        </div>
        <div className="premium-container relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black mb-4 drop-shadow-md text-animate">
              By The Numbers
            </h2>
            <div className="w-24 h-1.5 bg-[#FACC15] mx-auto mb-8 rounded-full reveal-up" />
            <p className="text-xl md:text-2xl text-blue-100 font-medium leading-relaxed reveal-up">
              Our proven track record of securing high-paying freight for our partners.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 stagger-reveal">
            {stats.map((stat, index) => (
              <div key={index} className="stagger-item stat-item text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all">
                <div className="text-5xl md:text-7xl font-black text-[#FACC15] mb-2">{stat.number}</div>
                <div className="text-xl text-blue-100 font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We're Different */}
      <section className="premium-section bg-white bg-geometric-shapes">
        <div className="premium-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-4">
              Why We're Different
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Experience the advantage of working with dispatchers who truly understand your business.
            </p>
          </div>
          <div className="max-w-6xl mx-auto space-y-8">
            <Card className="p-10 border-l-8 border-[#1E40AF] shadow-xl hover:translate-x-2 transition-transform">
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">Built by Truckers</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                We've been in your shoes. We know the difference between a good load and a great load. We understand deadhead miles, tight delivery windows, and the importance of cash flow.
              </p>
            </Card>
            <Card className="p-10 border-l-8 border-[#1E40AF] shadow-xl hover:translate-x-2 transition-transform">
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">No One-Size-Fits-All</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Every driver has different preferences, home locations, and equipment. We take the time to understand your specific needs and find loads that work for you.
              </p>
            </Card>
            <Card className="p-10 border-l-8 border-[#1E40AF] shadow-xl hover:translate-x-2 transition-transform">
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">Transparent Communication</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                You'll always know what's happening with your loads. No surprises, no hidden information. We believe in complete transparency with our drivers.
              </p>
            </Card>
            <Card className="p-10 border-l-8 border-[#1E40AF] shadow-xl hover:translate-x-2 transition-transform">
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">Long-Term Relationships</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                We're not interested in quick transactions. We build long-term partnerships with our drivers, helping them grow their businesses year after year.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="premium-section bg-gray-50 bg-radial-gradient">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#0F172A] mb-8 leading-tight">
              Join Our Growing Family
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 font-medium leading-relaxed">
              Experience the difference of working with a dispatch team that truly cares about your success and your bottom line.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-16 py-8 text-xl hover:scale-105 hover:shadow-2xl transition-all duration-300">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
