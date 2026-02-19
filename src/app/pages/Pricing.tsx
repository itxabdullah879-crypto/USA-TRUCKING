import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { CheckCircle2, XCircle } from "lucide-react";
import { SEOHead } from "../components/SEOHead";

export function Pricing() {
  const pricingPlans = [
    {
      type: "Semi Trucks",
      rate: "5%",
      description: "Flatbed, Stepdeck, Reefer, Dry Van",
      rpm: "$2.00 - $3.50",
      features: [
        "Dedicated dispatcher",
        "24/7 support",
        "Rate negotiation",
        "Paperwork handling",
        "Broker setup",
        "Route optimization",
        "Load tracking",
      ],
    },
    {
      type: "Power Only",
      rate: "7%",
      description: "Pulling customer-owned trailers",
      rpm: "$1.50 - $2.50",
      features: [
        "Dedicated dispatcher",
        "24/7 support",
        "Rate negotiation",
        "Paperwork handling",
        "Broker setup",
        "Route optimization",
        "Load tracking",
      ],
    },
    {
      type: "Hotshot",
      rate: "10%",
      description: "Expedited time-sensitive freight",
      rpm: "$2.50 - $4.00+",
      features: [
        "Dedicated dispatcher",
        "24/7 support",
        "Rate negotiation",
        "Paperwork handling",
        "Broker setup",
        "Route optimization",
        "Priority load access",
      ],
    },
  ];

  const included = [
    "Dedicated personal dispatcher",
    "Expert rate negotiation",
    "Complete paperwork management",
    "Broker packet handling",
    "Route planning & optimization",
    "24/7 support availability",
    "Load tracking & updates",
    "No setup fees",
    "No monthly minimums",
    "Cancel anytime - no contracts",
  ];

  const notIncluded = [
    "Fuel costs",
    "Insurance premiums",
    "Truck maintenance",
    "Toll fees",
    "Factoring fees (if used)",
  ];

  return (
    <div>
      <SEOHead
        title="Truck Dispatch Pricing | 101 Solutions – No Hidden Fees"
        description="Simple, transparent dispatch pricing for owner-operators. Pay only per load dispatched—no setup fees, no contracts, no monthly minimums. See rates at 101 Solutions."
        canonical="https://YOUR_DOMAIN/pricing"
      />
      {/* Hero Section */}
      <section className="bg-[#0F172A] text-white min-h-[40vh] flex items-center relative overflow-hidden">
        <div className="hero-gradient-bg opacity-30" />
        <div className="premium-container text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic text-animate">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed reveal-up">
            No hidden fees. No setup costs. Only pay when you get paid. We succeed when you succeed.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="premium-section bg-gray-50 bg-radial-gradient">
        <div className="premium-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 stagger-reveal">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className="stagger-item group p-10 hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-[#FACC15] bg-white cursor-pointer relative overflow-hidden" onClick={() => window.location.href = '/get-started'}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#1E40AF] opacity-0 group-hover:opacity-5 -mr-12 -mt-12 rounded-full transition-all duration-500 group-hover:scale-150" />
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-[#0F172A] mb-2 group-hover:text-[#1E40AF] transition-colors">{plan.type}</h3>
                  <p className="text-gray-600 mb-6">{plan.description}</p>
                  <div className="text-6xl font-black text-[#1E40AF] mb-2 group-hover:text-[#FACC15] transition-colors">{plan.rate}</div>
                  <p className="text-sm text-gray-600 font-bold uppercase tracking-wider">Per load dispatched</p>
                  <div className="mt-6 bg-[#FACC15] text-[#000] py-2 px-6 rounded-full inline-block group-hover:scale-105 transition-transform magnetic">
                    <p className="font-bold">Typical RPM: {plan.rpm}</p>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-[#1E40AF] mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/get-started">
                  <Button variant="primary" className="w-full py-6 font-bold group-hover:scale-[1.02] transition-transform">
                    Get Started Now
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included / Not Included */}
      <section className="premium-section bg-white bg-geometric-shapes">
        <div className="premium-container">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-[#0F172A] mb-16">
            Everything You Need to Succeed
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Included */}
            <Card className="p-10 border-2 border-[#1E40AF] shadow-lg">
              <h3 className="text-3xl font-bold text-[#1E40AF] mb-8 flex items-center">
                <CheckCircle2 className="w-10 h-10 mr-4" />
                What's Included
              </h3>
              <ul className="space-y-3">
                {included.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-[#1E40AF] mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Not Included */}
            <Card className="p-8 border-2 border-gray-300">
              <h3 className="text-2xl font-bold text-gray-700 mb-6 flex items-center">
                <XCircle className="w-8 h-8 mr-3" />
                What's Not Included
              </h3>
              <ul className="space-y-3">
                {notIncluded.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <XCircle className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>Note:</strong> These are your normal operating costs as a truck owner/operator. Our dispatch fee only covers our services.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="premium-section bg-gray-50 bg-radial-gradient">
        <div className="premium-container max-w-6xl">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-[#0F172A] mb-16">
            Pricing FAQs
          </h2>
          <div className="space-y-8">
            <Card className="p-8 hover:border-[#1E40AF] transition-all group">
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[#1E40AF] transition-colors">Do you require a contract?</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                No. We work on a load-by-load basis. You can stop using our services at any time without penalties.
              </p>
            </Card>
            <Card className="p-8 hover:border-[#1E40AF] transition-all group">
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[#1E40AF] transition-colors">When do I pay?</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                You only pay when you get paid. Our percentage is deducted from the load payment, so there are no upfront costs.
              </p>
            </Card>
            <Card className="p-8 hover:border-[#1E40AF] transition-all group">
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[#1E40AF] transition-colors">Are there any hidden fees?</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Absolutely not. The percentage rate is all you pay. No setup fees, no monthly minimums, no cancellation fees.
              </p>
            </Card>
            <Card className="p-8 hover:border-[#1E40AF] transition-all group">
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[#1E40AF] transition-colors">What if I'm not satisfied?</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Simply let us know. Since there are no contracts, you can stop using our services at any time if you're not completely satisfied.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="premium-section bg-[#1E40AF] text-white">
        <div className="premium-container text-center">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Ready to Maximize Your Earnings?
            </h2>
            <p className="text-xl md:text-2xl mb-12 text-blue-100 font-medium">
              Start with no setup fees, no contracts, and transparent pricing.
            </p>
            <Link to="/get-started">
              <Button size="lg" variant="primary" className="px-16 py-8 text-xl">
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
