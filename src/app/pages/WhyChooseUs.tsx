import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  Users,
  DollarSign,
  FileText,
  Shield,
  Clock,
  TrendingUp,
  Phone,
  MapPin,
  CheckCircle2,
  Award
} from "lucide-react";
import { SEOHead } from "../components/SEOHead";

export function WhyChooseUs() {
  const benefits = [
    {
      icon: Users,
      title: "Dedicated Dispatch Team",
      description: "You get your own dedicated dispatcher who learns your preferences, equipment specs, and preferred lanes. No more explaining yourself to different people every time.",
      details: [
        "Personal relationship with your dispatcher",
        "Consistent service quality",
        "They know your truck, your goals, your home location",
        "Available when you need them"
      ]
    },
    {
      icon: DollarSign,
      title: "Expert Rate Negotiation",
      description: "Our dispatchers are trained negotiators with years of experience. We know market rates and how to push for better pay on every load.",
      details: [
        "Maximize your revenue per mile",
        "Know when to accept and when to counter-offer",
        "Leverage relationships with brokers",
        "Track market rates in real-time"
      ]
    },
    {
      icon: FileText,
      title: "Complete Paperwork Management",
      description: "Never deal with rate confirmations, BOLs, or invoicing again. We handle all documentation from start to finish.",
      details: [
        "Rate confirmation processing",
        "POD collection and submission",
        "Invoice creation and tracking",
        "Detention and layover claims"
      ]
    },
    {
      icon: Shield,
      title: "Broker Setup & Vetting",
      description: "We handle all carrier packet submissions and only work with vetted, reliable brokers who pay on time.",
      details: [
        "Complete carrier packet handling",
        "Credit checks on all brokers",
        "Ongoing broker relationship management",
        "Quick payment tracking"
      ]
    },
    {
      icon: MapPin,
      title: "Strategic Route Planning",
      description: "We plan your routes to minimize deadhead miles and keep you moving efficiently from load to load.",
      details: [
        "Minimize empty miles",
        "Plan multi-stop loads when beneficial",
        "Consider your home time preferences",
        "Fuel-efficient routing"
      ]
    },
    {
      icon: Clock,
      title: "24/7 Support Availability",
      description: "Trucks don't stop at 5pm, and neither do we. Our team is available around the clock for emergencies and urgent needs.",
      details: [
        "After-hours support line",
        "Weekend and holiday coverage",
        "Emergency dispatcher on call",
        "Real-time load updates"
      ]
    }
  ];

  const comparisons = [
    {
      feature: "Dedicated Dispatcher",
      us: true,
      loadBoards: false,
      other: "Sometimes"
    },
    {
      feature: "Rate Negotiation",
      us: true,
      loadBoards: false,
      other: "Limited"
    },
    {
      feature: "Paperwork Handling",
      us: true,
      loadBoards: false,
      other: true
    },
    {
      feature: "24/7 Support",
      us: true,
      loadBoards: false,
      other: "Varies"
    },
    {
      feature: "No Contracts",
      us: true,
      loadBoards: true,
      other: false
    },
    {
      feature: "Broker Vetting",
      us: true,
      loadBoards: false,
      other: "Sometimes"
    }
  ];

  return (
    <div>
      <SEOHead
        title="Why Choose 101 Solutions | Truck Dispatch Services"
        description="Discover why owner-operators and small fleets choose 101 Solutions for truck dispatch. Dedicated dispatchers, expert rate negotiation, and no forced contracts."
        canonical="https://YOUR_DOMAIN/why-choose-us"
      />
      {/* Hero Section */}
      <section className="bg-[#0F172A] text-white min-h-[40vh] flex items-center relative overflow-hidden">
        <div className="hero-gradient-bg opacity-30" />
        <div className="premium-container relative z-10">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic leading-tight text-animate">
              Why Choose 101 Solutions?
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-5xl mx-auto reveal-up">
              The difference between just getting loads and maximizing your profit. We're your strategic partner on the road.
            </p>
          </div>
        </div>
      </section>

      {/* Main Benefits */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-6xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter italic text-animate">
              What Sets Us Apart
            </h2>
            <div className="w-32 h-2 bg-[#FACC15] mx-auto mb-8 rounded-full reveal-up" />
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed reveal-up">
              Comprehensive dispatch services meticulously designed for your ultimate success and high profitability.
            </p>
          </div>
          <div className="space-y-12">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-10 hover:shadow-2xl transition-all border-none shadow-xl bg-white overflow-hidden group reveal-up">
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="flex-shrink-0">
                    <div className="bg-[#1E40AF] text-white rounded-[2rem] p-6 lg:p-8 shadow-2xl group-hover:scale-105 group-hover:rotate-3 transition-transform">
                      <benefit.icon className="w-12 h-12 lg:w-16 lg:h-16" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter group-hover:text-[#1E40AF] transition-colors">{benefit.title}</h3>
                    <p className="text-gray-700 text-xl mb-8 leading-relaxed font-medium">{benefit.description}</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {benefit.details.map((detail, i) => (
                        <li key={i} className="flex items-center text-lg bg-gray-50 p-3 rounded-xl border border-gray-100 hover:border-[#FACC15] transition-colors">
                          <CheckCircle2 className="w-6 h-6 text-[#1E40AF] mr-3 flex-shrink-0" />
                          <span className="text-gray-700 font-bold">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="premium-section bg-[#0F172A] text-white overflow-hidden">
        <div className="premium-container">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-6xl font-black text-white mb-4 italic uppercase tracking-tighter">
              Compare Your Options
            </h2>
            <div className="w-24 h-2 bg-[#FACC15] mx-auto mb-8 rounded-full" />
            <p className="text-xl md:text-2xl text-blue-100 max-w-5xl mx-auto leading-relaxed">
              Why settle for less when you can have the best industry dispatchers in your corner?
            </p>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/10 max-w-6xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/10">
                    <th className="px-10 py-8 text-2xl font-black uppercase tracking-tighter border-b border-white/10">Feature</th>
                    <th className="px-10 py-8 text-2xl font-black uppercase tracking-tighter bg-[#1E40AF] text-white border-b border-[#1E40AF] text-center italic">101 Solutions</th>
                    <th className="px-10 py-8 text-2xl font-black uppercase tracking-tighter border-b border-white/10 text-center">Load Boards</th>
                    <th className="px-10 py-8 text-2xl font-black uppercase tracking-tighter border-b border-white/10 text-center">Others</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {comparisons.map((item, index) => (
                    <tr key={index} className="hover:bg-white/5 transition-colors">
                      <td className="px-10 py-6 text-xl font-bold border-r border-white/5">{item.feature}</td>
                      <td className="px-10 py-6 text-center bg-[#1E40AF]/20 border-r border-white/5">
                        {typeof item.us === 'boolean' ? (
                          item.us ? (
                            <CheckCircle2 className="w-8 h-8 text-[#FACC15] mx-auto drop-shadow-glow" />
                          ) : (
                            <span className="text-white/20">—</span>
                          )
                        ) : (
                          <span className="text-xl font-black text-[#FACC15]">{item.us}</span>
                        )}
                      </td>
                      <td className="px-10 py-6 text-center border-r border-white/5">
                        {typeof item.loadBoards === 'boolean' ? (
                          item.loadBoards ? (
                            <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto" />
                          ) : (
                            <span className="text-white/20">—</span>
                          )
                        ) : (
                          <span className="text-lg text-blue-100">{item.loadBoards}</span>
                        )}
                      </td>
                      <td className="px-10 py-6 text-center">
                        {typeof item.other === 'boolean' ? (
                          item.other ? (
                            <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto" />
                          ) : (
                            <span className="text-white/20">—</span>
                          )
                        ) : (
                          <span className="text-lg text-blue-100">{item.other}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-6xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">
              Real Results for Real Drivers
            </h2>
            <div className="w-32 h-2 bg-[#FACC15] mx-auto mb-8 rounded-full" />
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Our proven impact on driver success and business growth across the nation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Card className="p-10 text-center border-none shadow-2xl bg-white group hover:-translate-y-2 transition-transform rounded-[2.5rem]">
              <div className="bg-[#1E40AF] text-white rounded-[1.5rem] p-6 w-20 h-20 flex items-center justify-center mx-auto mb-8 shadow-xl group-hover:rotate-6 transition-transform">
                <TrendingUp className="w-10 h-10" />
              </div>
              <div className="text-6xl font-black text-[#1E40AF] mb-4 tracking-tighter">20-30%</div>
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">Higher RPM</h3>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">Average increase in revenue per mile through expert negotiation and market insights.</p>
            </Card>
            <Card className="p-10 text-center border-none shadow-2xl bg-white group hover:-translate-y-2 transition-transform rounded-[2.5rem]">
              <div className="bg-[#1E40AF] text-white rounded-[1.5rem] p-6 w-20 h-20 flex items-center justify-center mx-auto mb-8 shadow-xl group-hover:rotate-6 transition-transform">
                <Clock className="w-10 h-10" />
              </div>
              <div className="text-6xl font-black text-[#1E40AF] mb-4 tracking-tighter">10-15</div>
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">Hours Saved</h3>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">Per week previously spent finding loads and handling stressful office paperwork.</p>
            </Card>
            <Card className="p-10 text-center border-none shadow-2xl bg-white group hover:-translate-y-2 transition-transform rounded-[2.5rem]">
              <div className="bg-[#1E40AF] text-white rounded-[1.5rem] p-6 w-20 h-20 flex items-center justify-center mx-auto mb-8 shadow-xl group-hover:rotate-6 transition-transform">
                <Award className="w-10 h-10" />
              </div>
              <div className="text-6xl font-black text-[#1E40AF] mb-4 tracking-tighter">95%</div>
              <h3 className="text-2xl font-black text-[#0F172A] mb-4 uppercase tracking-tighter">Retention</h3>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">Of our clients continue partnering with us year after year for their growth.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="premium-section bg-[#1E40AF] text-white overflow-hidden">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black mb-8 leading-tight italic tracking-tighter">
              Experience The Difference
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium leading-relaxed">
              Join hundreds of high-earning drivers who have already made the switch. We handle the office, you handle the road.
            </p>
            <div className="button-group justify-center">
              <Link to="/get-started">
                <Button size="lg" variant="primary" className="px-16 py-8 text-xl w-full sm:w-auto hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  Get Started Now
                </Button>
              </Link>
              <a href="tel:+1234567890" className="w-full sm:w-auto">
                <Button size="lg" variant="secondary" className="px-12 py-8 text-xl w-full hover:scale-105 hover:shadow-2xl transition-all duration-300">
                  <Phone className="w-6 h-6 mr-3" />
                  Call Us Today
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
