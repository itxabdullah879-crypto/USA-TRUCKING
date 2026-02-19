import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { CheckCircle2, Truck, FileText, Rocket } from "lucide-react";
import { SEOHead } from "../components/SEOHead";

import { useState } from "react";

export function GetStarted() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());

    console.log("Get Started Form Data:", data);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset success after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const steps = [
    {
      icon: FileText,
      title: "Submit Your Information",
      description: "Fill out the form below with your details and equipment information"
    },
    {
      icon: CheckCircle2,
      title: "Quick Review",
      description: "We'll review your application and contact you within 24 hours"
    },
    {
      icon: Truck,
      title: "Get Set Up",
      description: "We'll help you complete any necessary paperwork and broker packets"
    },
    {
      icon: Rocket,
      title: "Start Earning",
      description: "Begin receiving high-paying loads matched to your preferences"
    }
  ];

  const requirements = [
    "Valid MC Number and Operating Authority",
    "$1M Liability Insurance",
    "$100K Cargo Insurance",
    "Current Certificate of Insurance (COI)",
    "W9 Form",
    "Truck specifications and dimensions"
  ];

  return (
    <div>
      <SEOHead
        title="Get Started with Truck Dispatch | 101 Solutions"
        description="Apply to work with 101 Solutions for truck dispatch services. Fast setup, no contracts. Owner-operators and small fleets welcome. Start earning more today."
        canonical="https://YOUR_DOMAIN/get-started"
      />
      {/* Hero Section */}
      <section className="bg-[#0F172A] text-white min-h-[30vh] flex items-center">
        <div className="premium-container">
          <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic">
              Get Started Today
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Join hundreds of successful drivers earning more with 101 Solutions
            </p>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="premium-section bg-white bg-radial-gradient">
        <div className="premium-container">
          <h2 className="text-3xl md:text-5xl font-bold text-center text-[#0F172A] mb-16">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {steps.map((step, index) => (
              <Card key={index} className="p-8 text-center relative hover:border-[#FACC15] transition-all">
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-[#1E40AF] text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg shadow-lg">
                  {index + 1}
                </div>
                <div className="bg-[#FACC15] text-[#000] rounded-2xl p-4 w-16 h-16 flex items-center justify-center mx-auto mb-6 mt-4 shadow-md">
                  <step.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed font-medium">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="premium-section bg-gray-50">
        <div className="premium-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Form */}
            <div className="lg:col-span-2 reveal-up">
              <Card className="p-10 shadow-xl border-none">
                <h2 className="text-3xl md:text-4xl font-black text-[#0F172A] mb-8">
                  Application Form
                </h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-xl font-bold text-[#1E40AF] mb-6 pb-2 border-b-2 border-gray-100 uppercase tracking-wider">
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName" className="font-bold mb-2 block">First Name *</Label>
                        <Input id="firstName" placeholder="John" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="font-bold mb-2 block">Last Name *</Label>
                        <Input id="lastName" placeholder="Doe" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="font-bold mb-2 block">Phone Number *</Label>
                      <Input id="phone" type="tel" placeholder="(123) 456-7890" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="font-bold mb-2 block">Email Address *</Label>
                      <Input id="email" type="email" placeholder="john@example.com" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                    </div>
                  </div>

                  {/* Business Information */}
                  <div>
                    <h3 className="text-xl font-bold text-[#1E40AF] mb-6 pb-2 border-b-2 border-gray-100 uppercase tracking-wider">
                      Business Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="mcNumber" className="font-bold mb-2 block">MC Number *</Label>
                        <Input id="mcNumber" placeholder="MC-123456" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                      </div>
                      <div>
                        <Label htmlFor="dotNumber" className="font-bold mb-2 block">DOT Number</Label>
                        <Input id="dotNumber" placeholder="DOT-123456" className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <Label htmlFor="businessName" className="font-bold mb-2 block">Business Name</Label>
                      <Input id="businessName" placeholder="Your Company LLC" className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="yearsInBusiness" className="font-bold mb-2 block">Years in Business *</Label>
                    <select
                      id="yearsInBusiness"
                      required
                      className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E40AF] transition-all"
                    >
                      <option value="">Select...</option>
                      <option value="new">Just starting / New authority</option>
                      <option value="1">Less than 1 year</option>
                      <option value="1-3">1-3 years</option>
                      <option value="3-5">3-5 years</option>
                      <option value="5+">5+ years</option>
                    </select>
                  </div>

                  {/* Equipment Information */}
                  <div>
                    <h3 className="text-xl font-bold text-[#1E40AF] mb-6 pb-2 border-b-2 border-gray-100 uppercase tracking-wider">
                      Equipment Information
                    </h3>
                    <div>
                      <Label htmlFor="equipmentType" className="font-bold mb-2 block">Primary Equipment Type *</Label>
                      <select
                        id="equipmentType"
                        required
                        className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E40AF] transition-all"
                      >
                        <option value="">Select equipment type</option>
                        <option value="flatbed">Flatbed</option>
                        <option value="stepdeck">Stepdeck</option>
                        <option value="reefer">Reefer</option>
                        <option value="dry-van">Dry Van</option>
                        <option value="power-only">Power Only</option>
                        <option value="hotshot">Hotshot</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="numberOfTrucks" className="font-bold mb-2 block">Number of Trucks *</Label>
                      <Input id="numberOfTrucks" type="number" min="1" placeholder="1" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                    </div>
                    <div>
                      <Label htmlFor="homeBase" className="font-bold mb-2 block">Home Base (City, State) *</Label>
                      <Input id="homeBase" placeholder="Chicago, IL" required className="py-6 border-gray-300 focus:border-[#1E40AF]" />
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div>
                    <h3 className="text-xl font-bold text-[#1E40AF] mb-6 pb-2 border-b-2 border-gray-100 uppercase tracking-wider">
                      Additional Details
                    </h3>
                    <div>
                      <Label htmlFor="preferredLanes" className="font-bold mb-2 block">Preferred Lanes or Regions</Label>
                      <Textarea
                        id="preferredLanes"
                        placeholder="e.g., Midwest to Southwest, Southeast regional, etc."
                        rows={3}
                        className="mt-1 border-gray-300 focus:border-[#1E40AF]"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="additionalInfo" className="font-bold mb-2 block">Additional Comments</Label>
                    <Textarea
                      id="additionalInfo"
                      placeholder="Anything else you'd like us to know..."
                      rows={3}
                      className="mt-1 border-gray-300 focus:border-[#1E40AF]"
                    />
                  </div>

                  {/* Submit */}
                  <div className="bg-gray-100 p-6 rounded-2xl">
                    <p className="text-sm text-gray-600 mb-6 font-medium">
                      By submitting this form, you agree to be contacted by 101 Solutions regarding our services. We value your privacy and will never share your information.
                    </p>
                    <Button
                      type="submit"
                      size="lg"
                      variant="primary"
                      className="w-full py-8 text-xl group relative overflow-hidden"
                      disabled={isSubmitting}
                    >
                      <span className={`flex items-center justify-center transition-all duration-300 ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                        {isSuccess ? 'Application Submitted!' : 'Submit Application'}
                      </span>
                      {isSubmitting && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
                        </div>
                      )}
                    </Button>
                    {isSuccess && (
                      <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded mt-4" role="alert">
                        <p className="font-bold">Success!</p>
                        <p>Thank you! We'll contact you within 24 hours to get you set up and earning.</p>
                      </div>
                    )}
                  </div>
                </form>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8 reveal-up">
              {/* Requirements */}
              <Card className="p-8 border-2 border-[#1E40AF] shadow-lg">
                <h3 className="text-2xl font-black text-[#0F172A] mb-6">
                  What You'll Need
                </h3>
                <ul className="space-y-4">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start text-lg">
                      <CheckCircle2 className="w-6 h-6 text-[#1E40AF] mr-3 flex-shrink-0 mt-1" />
                      <span className="text-gray-700 font-medium">{req}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* No Contracts */}
              <Card className="p-8 bg-[#FACC15] border-none shadow-xl transform skew-y-1">
                <div className="-skew-y-1">
                  <h3 className="text-2xl font-black text-[#000] mb-4">
                    Zero Commitment
                  </h3>
                  <p className="text-[#000] text-lg font-medium leading-relaxed">
                    Try our service with zero commitment. No long-term contracts, no cancellation fees. We prove our value every single load.
                  </p>
                </div>
              </Card>

              {/* Quick Setup */}
              <Card className="p-8 bg-[#1E40AF] text-white border-none shadow-xl">
                <Rocket className="w-12 h-12 mb-6 text-[#FACC15]" />
                <h3 className="text-2xl font-black mb-4">
                  24-48 Hour Setup
                </h3>
                <p className="text-blue-100 text-lg mb-6 leading-relaxed font-medium">
                  Most drivers are dispatched on their first load within 48 hours of application submission.
                </p>
                <ul className="space-y-3 font-bold">
                  <li className="flex items-center">✓ Fast approval process</li>
                  <li className="flex items-center">✓ We handle broker packets</li>
                  <li className="flex items-center">✓ Immediate load search</li>
                </ul>
              </Card>

              {/* Need Help */}
              <Card className="p-8 bg-white border-2 border-gray-200 shadow-lg">
                <h3 className="text-2xl font-black text-[#0F172A] mb-4">
                  Need Help?
                </h3>
                <p className="text-gray-600 mb-6 text-lg">
                  Have questions about the application or our dispatch process?
                </p>
                <a href="tel:+1234567890">
                  <Button variant="outline" className="w-full py-6 font-bold">
                    Call (123) 456-7890
                  </Button>
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
