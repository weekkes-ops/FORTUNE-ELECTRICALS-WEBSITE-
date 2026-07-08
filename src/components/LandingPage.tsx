import React from 'react';
import { Logo } from './Logo';
import { Zap, Shield, Clock, Award, Phone, Mail, MapPin, ChevronLeft, ChevronRight, Menu, X, Facebook, Twitter, Instagram, Linkedin, Target, Users, CheckCircle, Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full z-50 glass-panel">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Logo className="w-12 h-12 md:w-16 md:h-16" />
              <span className="text-xl md:text-2xl font-bold tracking-tight text-brand-primary">
                FORTUNE<span className="text-slate-700 font-light">ELECTRICALS</span>
              </span>
            </a>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-slate-600 hover:text-brand-primary font-medium transition-colors">Home</a>
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="text-slate-600 hover:text-brand-primary font-medium transition-colors">Services</a>
            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="text-slate-600 hover:text-brand-primary font-medium transition-colors">Projects</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="text-slate-600 hover:text-brand-primary font-medium transition-colors">About</a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="bg-brand-primary text-white px-6 py-2.5 rounded-full font-semibold hover:bg-brand-secondary transition-all shadow-md hover:shadow-lg">
              Get a Quote
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-slate-600 p-2"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50">Home</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }} className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50">Services</a>
              <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50">Projects</a>
              <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} className="block px-3 py-4 text-base font-medium text-slate-700 hover:bg-slate-50">About</a>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} className="block px-3 py-4 text-base font-semibold text-brand-primary">Get a Quote</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=1000",
      alt: "Certified Electrical Panel Inspection",
      badge: "Inspections & Maintenance",
      title: "Licensed & Insured Services",
      desc: "Full compliance with national electrical safety codes."
    },
    {
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000",
      alt: "Industrial Machinery Control Panel",
      badge: "Industrial Solutions",
      title: "Smart Machine Controls",
      desc: "Automated systems and complex high-voltage plant power."
    },
    {
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=1000",
      alt: "Power Grid Infrastructure at Sunset",
      badge: "Power Grid Infrastructure",
      title: "Substations & High-Voltage",
      desc: "Robust power distribution networks and grid maintenance."
    }
  ];

  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-100/50 -skew-x-12 transform translate-x-1/4" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-sm font-bold tracking-wider uppercase mb-6">
              Certified Electrical Contractors
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
              Powering Your <span className="text-brand-primary">Future</span> With Precision.
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              From residential wiring to complex industrial installations, Fortune Electricals delivers safe, reliable, and innovative electrical solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-brand-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-secondary transition-all shadow-xl shadow-brand-primary/20 flex items-center justify-center gap-2"
              >
                Our Services <ChevronRight size={20} />
              </button>
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                View Portfolio
              </button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 border-t border-slate-200 pt-8">
              <div>
                <p className="text-2xl font-bold text-slate-900">15+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Years Exp.</p>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <p className="text-2xl font-bold text-slate-900">2.5k+</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Projects</p>
              </div>
              <div className="w-px h-10 bg-slate-200" />
              <div>
                <p className="text-2xl font-bold text-slate-900">100%</p>
                <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold">Safety Record</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[600px] group bg-slate-950">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img 
                    src={slides[current].image} 
                    alt={slides[current].alt} 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Navigation arrows visible on hover */}
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 hover:bg-brand-primary text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-10 hover:scale-110 shadow-lg"
                aria-label="Previous slide"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 hover:bg-brand-primary text-white flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-10 hover:scale-110 shadow-lg"
                aria-label="Next slide"
              >
                <ChevronRight size={24} />
              </button>

              {/* Slide Badge, Title, Description */}
              <div className="absolute bottom-10 left-6 right-6 md:left-8 md:right-8 bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 z-10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-primary p-3 rounded-full text-white flex-shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-primary bg-blue-50 px-2 py-0.5 rounded-full mb-2 inline-block">
                      {slides[current].badge}
                    </span>
                    <h3 className="text-white font-extrabold text-xl mb-1 leading-tight">{slides[current].title}</h3>
                    <p className="text-slate-300 text-sm">{slides[current].desc}</p>
                  </div>
                </div>
              </div>

              {/* Dots / Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2.5 z-10">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrent(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      idx === current ? 'bg-brand-primary w-7' : 'bg-white/40 hover:bg-white/80 w-2.5'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-accent/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-primary/10 rounded-full blur-3xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const servicesData = [
  {
    title: "Residential Services",
    description: "Complete home wiring, lighting design, panel upgrades, and smart home integration.",
    inDepth: "Our residential team brings the highest standards of safety and comfort to your home. We specialize in everything from custom lighting designs that enhance your living spaces to robust panel upgrades and state-of-the-art smart home integrations. Whether you're building a new home or renovating an existing one, we ensure your electrical systems are reliable, efficient, and fully compliant with national safety codes.",
    benefits: [
      "Personalized Smart Home Consultations",
      "Energy-Efficient LED Lighting Upgrades",
      "Complete Home Rewiring & Safety Inspections",
      "Backup Generator Installation & Maintenance"
    ],
    relatedProjects: ["Luxury Villa Rewiring", "Modern Apartment Complex"],
    icon: <Zap className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Commercial Projects",
    description: "Retail fit-outs, office lighting, data cabling, and emergency backup systems.",
    inDepth: "We understand that in business, downtime is not an option. Our commercial services are designed to provide robust, scalable electrical infrastructure that supports your daily operations. From high-speed data cabling and comprehensive office lighting solutions to large-scale retail fit-outs and emergency backup power, we deliver projects on time and within budget, with minimal disruption to your workflow.",
    benefits: [
      "Structured Data & Network Cabling",
      "High-Performance Commercial Lighting",
      "UPS & Standby Power Solutions",
      "Preventative Maintenance Contracts"
    ],
    relatedProjects: ["Freetown Tech Hub", "City Mall Lighting"],
    icon: <Award className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Industrial Solutions",
    description: "Heavy machinery power, control systems, preventative maintenance, and high-voltage work.",
    inDepth: "Our industrial division handles complex power requirements for manufacturing, processing, and mining operations. We are experts in high-voltage distribution, motor control systems, and automated production line power. Our focus on preventative maintenance and rigorous safety compliance ensures that your heavy machinery operates safely and at peak efficiency, protecting both your workforce and your bottom line.",
    benefits: [
      "Industrial Automation & Control Systems",
      "High-Voltage Substation Maintenance",
      "Harmonic Analysis & Power Quality Audits",
      "24/7 Production Support Services"
    ],
    relatedProjects: ["Mining Facility Power Grid", "Manufacturing Plant Automation"],
    icon: <Shield className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600"
  },
  {
    title: "Emergency Support",
    description: "24/7 rapid response for electrical failures, storm damage, and safety hazards.",
    inDepth: "When electrical emergencies strike, speed and expertise are critical. Our dedicated rapid-response team is available 24/7 to handle critical fault recoveries, storm damage repairs, and hazardous situations. We prioritize your family's safety and your business's continuity, arriving fully equipped to diagnose and stabilize any electrical crisis, no matter the hour.",
    benefits: [
      "Immediate Response to Critical Faults",
      "Storm & Water Damage Power Recovery",
      "24/7 Emergency Dispatch Center",
      "Safety Inspections & Hazardous Stabilization"
    ],
    relatedProjects: ["Emergency Restoration"],
    icon: <Clock className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=600"
  }
];

const Services = () => {
  const [selectedService, setSelectedService] = React.useState<null | typeof servicesData[0]>(null);

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Our Expertise</h2>
          <p className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Comprehensive Electrical Solutions</p>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We provide a full range of electrical services tailored to meet the unique needs of our diverse clientele. Click on a service to learn more.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <motion.button
              key={service.title}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedService(service)}
              className="text-left group bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 transition-all hover:shadow-2xl hover:shadow-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-white text-brand-primary px-4 py-2 rounded-full font-bold shadow-lg">Learn More</span>
                </div>
              </div>
              <div className="p-8">
                <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg text-brand-primary mb-6 group-hover:bg-brand-primary group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-[2rem] shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 z-10 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/30 transition-colors md:bg-slate-100 md:text-slate-600 md:hover:bg-slate-200"
              >
                <X size={24} />
              </button>

              <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                <img 
                  src={selectedService.image} 
                  alt={selectedService.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-brand-primary/40 to-transparent" />
                <div className="absolute bottom-8 left-8 text-white">
                  <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl inline-block mb-4">
                    {selectedService.icon}
                  </div>
                  <h3 className="text-3xl font-bold">{selectedService.title}</h3>
                </div>
              </div>

              <div className="md:w-3/5 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                <div className="mb-8">
                  <h4 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">In-Depth Details</h4>
                  <p className="text-slate-600 text-lg leading-relaxed">{selectedService.inDepth}</p>
                </div>

                <div className="mb-8">
                  <h4 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Key Benefits</h4>
                  <ul className="space-y-4">
                    {selectedService.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="mt-1 bg-emerald-100 text-emerald-600 p-1 rounded-full flex-shrink-0">
                          <CheckCircle size={16} />
                        </div>
                        <span className="text-slate-700 font-medium">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h4 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Related Projects</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedService.relatedProjects.map((project, i) => (
                      <span key={i} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-medium">
                        {project}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 border-t border-slate-100 pt-8">
                  <button 
                    onClick={() => {
                      setSelectedService(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex-1 bg-brand-primary text-white py-4 rounded-xl font-bold hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20"
                  >
                    Request Service
                  </button>
                  <button 
                    onClick={() => setSelectedService(null)}
                    className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-xl font-bold hover:bg-slate-200 transition-all text-center"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const About = () => {
  const values = [
    {
      title: "Integrity",
      description: "We believe in honest communication and transparent pricing in every project.",
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: "Safety First",
      description: "Zero-compromise approach to safety for our team and your property.",
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      title: "Innovation",
      description: "Staying ahead with the latest smart home and industrial technologies.",
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: "Excellence",
      description: "Delivering superior craftsmanship that stands the test of time.",
      icon: <Award className="w-6 h-6" />
    }
  ];

  const team = [
    {
      name: "Moriba Fortune",
      role: "CEO",
      bio: "Visionary leader with 15+ years of experience in the electrical industry."
    },
    {
      name: "Sherif Sowa",
      role: "Administrator",
      bio: "Ensuring operational excellence and seamless project management."
    },
    {
      name: "John Francis",
      role: "Assistant Contractor",
      bio: "Dedicated to high-quality craftsmanship and safety on every site."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* History & Mission */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Our Story</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">A Legacy of Excellence Since 2009</h3>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Founded on the principles of hard work and technical mastery, Fortune Electricals began as a small family-owned operation in Freetown. Over the past 15 years, we've grown into a leading regional contractor, but our core commitment remains the same: providing the highest quality electrical work with a personal touch.
            </p>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex gap-4 items-start">
                <div className="bg-brand-primary/10 p-3 rounded-2xl text-brand-primary">
                  <Target className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">Our Mission</h4>
                  <p className="text-slate-600">
                    To provide safe, efficient, and innovative electrical solutions that power progress, enhance lives, and build lasting infrastructure for our community.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800" 
              alt="Our Team at Work" 
              className="rounded-3xl shadow-2xl"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -right-6 bg-brand-primary text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-4xl font-bold mb-1">15+</p>
              <p className="text-sm font-medium uppercase tracking-wider">Years of Trust</p>
            </div>
          </motion.div>
        </div>
 
        {/* Core Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">The foundation of everything we do, from the smallest repair to the largest industrial project.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-brand-primary mb-6">{value.icon}</div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
 
        {/* Team Section */}
        <div>
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Meet Our Leadership</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">A team of dedicated professionals committed to your project's success.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <motion.div
                key={member.name}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all text-center flex flex-col justify-center h-full relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-primary" />
                <h4 className="text-2xl font-bold text-slate-900 mb-2">{member.name}</h4>
                <p className="text-brand-primary font-bold text-xs tracking-wider uppercase mb-4">{member.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [filter, setFilter] = React.useState('All');

  const projects = [
    {
      title: "Luxury Villa Rewiring",
      category: "Residential",
      description: "Complete electrical overhaul for a 5-bedroom villa, including smart lighting and solar integration.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Freetown Tech Hub",
      category: "Commercial",
      description: "Installation of data centers, high-speed networking, and backup power systems for a major tech incubator.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Mining Facility Power Grid",
      category: "Industrial",
      description: "Design and implementation of high-voltage power distribution for a remote mining site.",
      image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Modern Apartment Complex",
      category: "Residential",
      description: "Electrical infrastructure for a 20-unit residential building with energy-efficient systems.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "City Mall Lighting",
      category: "Commercial",
      description: "Architectural lighting design and installation for the main atrium and retail corridors.",
      image: "https://images.unsplash.com/photo-1567449303078-57ad995bd301?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Manufacturing Plant Automation",
      category: "Industrial",
      description: "Integration of PLC controls and automated assembly line power systems.",
      image: "https://images.unsplash.com/photo-1565608438257-fac3c27beb36?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const testimonials = [
    {
      name: "Alhaji Kamara",
      role: "Property Developer",
      content: "Fortune Electricals delivered our project ahead of schedule and with impeccable quality. Their attention to safety is unmatched.",
      rating: 5
    },
    {
      name: "Mariama Bangura",
      role: "Business Owner",
      content: "The team was professional, clean, and very knowledgeable. They fixed issues that other contractors couldn't solve.",
      rating: 5
    },
    {
      name: "James Wilson",
      role: "Industrial Manager",
      content: "Reliable partners for our heavy-duty electrical needs. Their maintenance plan has saved us thousands in downtime.",
      rating: 5
    }
  ];

  const filteredProjects = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-primary font-bold tracking-widest uppercase text-sm mb-4">Our Portfolio</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Recent Projects</h3>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore our diverse range of successful electrical installations across various sectors.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {['All', 'Residential', 'Commercial', 'Industrial'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === cat 
                  ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative overflow-hidden rounded-3xl bg-slate-100"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <span className="text-brand-accent text-sm font-bold uppercase tracking-wider mb-2">{project.category}</span>
                  <h4 className="text-white text-xl font-bold mb-2">{project.title}</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Testimonials */}
        <div className="bg-slate-50 rounded-[3rem] p-12 md:p-20 border border-slate-100">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">What Our Clients Say</h3>
            <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full" />
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {testimonials.map((t) => (
              <div key={t.name} className="relative">
                <Quote className="absolute -top-4 -left-4 text-brand-primary/10 w-12 h-12" />
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 italic mb-6 relative z-10">"{t.content}"</p>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
      // Reset after some time
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-primary/10 blur-3xl -z-0" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to start your <span className="text-brand-accent">next project?</span></h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Contact us today for a free consultation and quote. Our team of experts is ready to help you power your vision.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Phone className="text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm uppercase font-bold tracking-wider">Call Us</p>
                  <a href="tel:+23278612054" className="text-xl font-bold hover:text-brand-accent transition-colors">+232 78 612054 / +232 75 282019</a>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <Mail className="text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm uppercase font-bold tracking-wider">Email Us</p>
                  <a href="mailto:info@fortuneelectricals.com" className="text-xl font-bold hover:text-brand-accent transition-colors">info@fortuneelectricals.com</a>
                </div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="bg-white/10 p-4 rounded-2xl">
                  <MapPin className="text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm uppercase font-bold tracking-wider">Visit Us</p>
                  <p className="text-xl font-bold">64 Willington Street, Freetown, Sierra Leone</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                  <p className="text-slate-600">Thank you for reaching out. We'll get back to you shortly.</p>
                </motion.div>
              ) : (
                <motion.form 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="full-name" className="block text-slate-700 font-bold mb-2">Full Name</label>
                      <input id="full-name" required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-slate-700 font-bold mb-2">Email Address</label>
                      <input id="email" required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service-type" className="block text-slate-700 font-bold mb-2">Service Type</label>
                    <select id="service-type" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all">
                      <option>Residential</option>
                      <option>Commercial</option>
                      <option>Industrial</option>
                      <option>Emergency</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-slate-700 font-bold mb-2">Message</label>
                    <textarea id="message" required rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <button type="submit" className="w-full bg-brand-primary text-white font-bold py-4 rounded-xl hover:bg-brand-secondary transition-all shadow-lg shadow-brand-primary/20">
                    Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Logo className="w-16 h-16" color="#FFFFFF" />
              <span className="text-2xl font-bold tracking-tight">
                FORTUNE<span className="text-slate-400 font-light">ELECTRICALS</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Premium electrical contracting services for over 15 years. We pride ourselves on safety, quality, and customer satisfaction in every project we undertake.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-slate-500">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-brand-accent transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-brand-accent transition-colors">Projects</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">About Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-slate-500">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-brand-primary transition-all"><Facebook size={20} /></a>
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-brand-primary transition-all"><Twitter size={20} /></a>
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-brand-primary transition-all"><Instagram size={20} /></a>
              <a href="#" className="bg-white/5 p-3 rounded-xl hover:bg-brand-primary transition-all"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2024 Fortune Electricals. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Projects />
      <Contact />
      <Footer />
      
      {/* Floating Emergency Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <motion.a
          href="tel:+23278612054"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="bg-red-600 text-white p-4 rounded-full shadow-2xl shadow-red-600/40 flex items-center gap-3 pr-6"
        >
          <div className="bg-white/20 p-2 rounded-full animate-pulse">
            <Phone size={24} />
          </div>
          <span className="font-bold">24/7 Emergency</span>
        </motion.a>
      </div>
    </div>
  );
}
