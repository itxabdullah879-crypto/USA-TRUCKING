import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Phone, Mail, MessageCircle, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { SEOHead } from "../components/SEOHead";


gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const cardsRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (cardsRef.current) {
        gsap.from(cardsRef.current.children, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
          },
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out"
        });
      }
    }, cardsRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());

    // Basic validation check
    const requiredFields = ['firstName', 'lastName', 'phone', 'email', 'message'];
    const isInvalid = requiredFields.some(field => !data[field]);

    if (isInvalid) {
      alert("Please fill in all required fields.");
      setIsSubmitting(false);
      return;
    }

    console.log("Form Submission Data:", data);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset success after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <div>
      <SEOHead
        title="Contact 101 Solutions | Get a Dispatch Consultation"
        description="Contact 101 Solutions to get started with truck dispatch services. Call, email, or WhatsApp us—owner-operators and small fleets welcome."
        canonical="https://YOUR_DOMAIN/contact"
      />
      {/* Hero Section */}
      <section className="bg-[#0F172A] text-white min-h-[40vh] flex items-center">
        <div className="premium-container">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 italic">
              Get In Touch
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-5xl mx-auto">
              Have questions or ready to join our fleet? We're here to help. Reach out and our expert team will respond within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="premium-section bg-gray-50 bg-radial-gradient">
        <div className="premium-container">
          <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Call Us */}
            <a
              href="tel:1234567890"
              className="block group h-full focus:outline-none"
              aria-label="Call Us"
            >
              <Card className="h-full p-10 text-center transition-all duration-300 ease-out border-2 border-transparent hover:border-[#FACC15] shadow-lg group-hover:shadow-xl group-hover:scale-[1.05] cursor-pointer relative z-10 bg-white">
                <div className="bg-[#1E40AF] text-white rounded-2xl p-5 w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <Phone className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">Call Us</h3>
                <span className="text-2xl font-black text-[#1E40AF] group-hover:text-[#FACC15] transition-colors">
                  (123) 456-7890
                </span>
                <p className="text-gray-600 mt-4 leading-relaxed font-medium">Mon-Fri: 8am - 8pm EST<br />24/7 Support for Active Drivers</p>
              </Card>
            </a>

            {/* Email Us */}
            <a
              href="mailto:info@101solutions.com"
              className="block group h-full focus:outline-none"
              aria-label="Email Us"
            >
              <Card className="h-full p-10 text-center transition-all duration-300 ease-out border-2 border-transparent hover:border-[#FACC15] shadow-lg group-hover:shadow-xl cursor-pointer relative z-10 bg-white">
                <div className="bg-[#1E40AF] text-white rounded-2xl p-5 w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <Mail className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">Email Us</h3>
                <span className="text-xl font-bold text-[#1E40AF] group-hover:text-[#FACC15] transition-colors break-all relative inline-block">
                  info@101solutions.com
                  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-[#FACC15] transition-all duration-500 ease-in-out group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                </span>
                <p className="text-gray-600 mt-4 leading-relaxed font-medium">We respond to all inquiries<br />within 24 hours.</p>
              </Card>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="block group h-full focus:outline-none"
              aria-label="Chat on WhatsApp"
            >
              <Card className="h-full p-10 text-center transition-all duration-300 ease-out border-2 border-transparent hover:border-[#FACC15] shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 cursor-pointer relative z-10 bg-white">
                <div className="bg-[#1E40AF] text-white rounded-2xl p-5 w-20 h-20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg">
                  <MessageCircle className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">WhatsApp</h3>
                <div className="inline-block bg-[#1E40AF] text-white px-8 py-3 rounded-full font-bold group-hover:bg-[#FACC15] group-hover:text-[#0F172A] transition-all duration-300 shadow-md group-hover:shadow-xl">
                  Chat with Us
                </div>
                <p className="text-gray-600 mt-4 leading-relaxed font-medium">Quick answers efficiently<br />via WhatsApp.</p>
              </Card>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="premium-section bg-white">
        <div className="premium-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="reveal-up">
              <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-8 uppercase tracking-tighter">
                Send Us a Message
              </h2>
              <div className="w-20 h-1.5 bg-[#FACC15] mb-10 rounded-full" />
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName" className="font-bold mb-2 block">First Name *</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      required
                      className="py-6 border-gray-300 focus:border-[#1E40AF]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="font-bold mb-2 block">Last Name *</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      required
                      className="py-6 border-gray-300 focus:border-[#1E40AF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="phone" className="font-bold mb-2 block">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="(123) 456-7890"
                      required
                      className="py-6 border-gray-300 focus:border-[#1E40AF]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="font-bold mb-2 block">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      className="py-6 border-gray-300 focus:border-[#1E40AF]"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="truckType" className="font-bold mb-2 block">Truck Type</Label>
                  <select
                    id="truckType"
                    className="w-full mt-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#1E40AF] transition-all"
                  >
                    <option value="">Select truck type</option>
                    <option value="flatbed">Flatbed</option>
                    <option value="stepdeck">Stepdeck</option>
                    <option value="reefer">Reefer</option>
                    <option value="dry-van">Dry Van</option>
                    <option value="power-only">Power Only</option>
                    <option value="hotshot">Hotshot</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message" className="font-bold mb-2 block">Message *</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us how we can help you..."
                    required
                    rows={5}
                    className="mt-1 border-gray-300 focus:border-[#1E40AF]"
                  />
                </div>

                <Button type="submit" size="lg" variant="primary" className="w-full py-8 text-xl">
                  Send Message
                </Button>
              </form>
            </div>

            {/* Business Info */}
            <div className="reveal-up">
              <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-8 uppercase tracking-tighter">
                Our Office
              </h2>
              <div className="w-20 h-1.5 bg-[#FACC15] mb-10 rounded-full" />

              <Card className="p-10 mb-8 shadow-xl border-none bg-gray-50">
                <div className="flex items-start space-x-6 mb-10">
                  <div className="bg-[#1E40AF] text-white p-4 rounded-2xl shadow-lg">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-[#0F172A]">Service Area</h3>
                    <p className="text-gray-600 text-lg leading-relaxed font-medium">
                      We dispatch loads across all 48 contiguous United States. Wherever your truck runs, we can help.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="bg-[#1E40AF] text-white p-4 rounded-2xl shadow-lg">
                    <Clock className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-[#0F172A]">Business Hours</h3>
                    <div className="text-gray-600 space-y-2 text-lg font-medium">
                      <p><strong className="text-[#1E40AF]">Office:</strong> Mon-Fri, 8:00 AM - 8:00 PM EST</p>
                      <p><strong className="text-[#1E40AF]">Emergency Support:</strong> 24/7 for active drivers</p>
                      <p><strong className="text-[#1E40AF]">Weekend:</strong> Emergency support available</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="p-10 bg-[#1E40AF] text-white shadow-2xl border-none">
                <h3 className="text-2xl font-black mb-6 flex items-center">
                  <CheckCircle2 className="w-8 h-8 mr-3 text-[#FACC15]" />
                  Quick Response Guarantee
                </h3>
                <ul className="space-y-4 text-blue-100 text-lg font-medium">
                  <li className="flex items-start">
                    <span className="mr-3 text-[#FACC15] font-black">✓</span>
                    <span>Calls answered within 2 rings in office hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-[#FACC15] font-black">✓</span>
                    <span>Email responses within 4 hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-[#FACC15] font-black">✓</span>
                    <span>24/7 emergency support for partners</span>
                  </li>
                </ul>
              </Card>

              <div className="mt-8 p-8 bg-[#FACC15] rounded-3xl shadow-xl transform skew-x-1">
                <div className="-skew-x-1">
                  <h3 className="text-2xl font-black text-[#000] mb-4">Prefer to Talk?</h3>
                  <p className="text-[#000] mb-6 text-lg font-medium leading-relaxed">
                    Most drivers prefer a quick phone call. We're happy to answer all your questions.
                  </p>
                  <a href="tel:+1234567890">
                    <Button className="w-full bg-[#000] text-white hover:bg-gray-800 py-8 text-xl font-black shadow-lg">
                      <Phone className="w-6 h-6 mr-3" />
                      (123) 456-7890
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="premium-section bg-gray-50 bg-geometric-shapes">
        <div className="premium-container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#0F172A] mb-4">
              Serving Drivers Nationwide
            </h2>
            <div className="w-20 h-1.5 bg-[#FACC15] mx-auto mb-6 rounded-full" />
            <p className="text-xl text-gray-600 max-w-5xl mx-auto leading-relaxed">
              Dispatching loads across all 48 states. Your reliable partner on every mile.
            </p>
          </div>
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden h-[30rem] border-4 border-white">
            <iframe
              title="USA Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25438834.347470745!2d-113.72286855!3d36.24217485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
