/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Menu, 
  X, 
  CheckCircle2, 
  Hammer, 
  ShieldCheck, 
  Users, 
  Zap,
  Scissors,
  Key,
  ArrowRight
} from 'lucide-react';

// --- Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: React.ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'; 
  className?: string;
  [key: string]: any;
}) => {
  const baseStyles = "px-7 py-3.5 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm tracking-wide";
  const variants = {
    primary: "bg-leather text-white hover:bg-leather-dark shadow-soft hover:shadow-premium active:scale-[0.98]",
    secondary: "bg-beige-deep text-charcoal hover:bg-stone-300 active:scale-[0.98]",
    outline: "border border-leather/30 text-leather hover:bg-leather hover:text-white active:scale-[0.98]",
    ghost: "text-charcoal hover:bg-stone-100"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const SectionHeading = ({ 
  title, 
  subtitle, 
  centered = true,
  light = false 
}: { 
  title: string; 
  subtitle?: string; 
  centered?: boolean;
  light?: boolean;
}) => (
  <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
    <h2 className={`text-3xl md:text-5xl font-bold mb-6 ${light ? 'text-white' : 'text-charcoal'} text-balance`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg ${light ? 'text-white/70' : 'text-stone-600'} max-w-2xl ${centered ? 'mx-auto' : ''} text-balance`}>
        {subtitle}
      </p>
    )}
    <div className={`h-[2px] w-12 bg-leather/40 mt-8 ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

const Badge = ({ children, icon: Icon }: { children: React.ReactNode; icon?: any }) => (
  <div className="flex items-center gap-2.5 px-4 py-2 bg-white/60 backdrop-blur-sm border border-stone-200/50 rounded-full shadow-soft">
    {Icon && <Icon size={14} className="text-leather" />}
    <span className="text-[11px] font-bold uppercase tracking-widest text-stone-700">{children}</span>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'About', href: '#about' },
    { name: 'Visit Us', href: '#visit' },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-leather/10 selection:text-leather">
      {/* 1. Sticky Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-cream/90 backdrop-blur-xl shadow-soft py-3' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-leather rounded-full flex items-center justify-center text-white shadow-soft group-hover:scale-105 transition-transform">
              <Hammer size={18} />
            </div>
            <span className="text-lg md:text-xl font-serif font-bold tracking-tight text-charcoal">
              Milton Mall <span className="text-leather/80">Shoe Repair</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[13px] font-semibold uppercase tracking-widest text-charcoal/70 hover:text-leather transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" className="py-2.5 px-6">
              <Phone size={14} />
              Call Now
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-charcoal hover:bg-stone-100 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-cream border-t border-stone-200 shadow-premium overflow-hidden"
            >
              <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-lg font-medium text-charcoal border-b border-stone-100 pb-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <Button variant="primary" className="w-full mt-4">
                  <Phone size={18} />
                  Call Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden bg-white">
          {/* Subtle Background Elements */}
          <div className="absolute inset-0 bg-beige-soft/20 -z-10"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-beige-deep/5 to-transparent -z-10"></div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-xl"
              >
                <div className="inline-flex items-center gap-3 mb-8">
                  <span className="w-12 h-[1px] bg-leather"></span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-leather">Milton Mall Shoe Repair</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[1.05] mb-8 tracking-tight">
                  Bring Your Favorite <br />
                  <span className="text-leather italic font-medium">Shoes Back to Life</span>
                </h1>
                
                <p className="text-lg md:text-xl text-stone-600 mb-12 leading-relaxed">
                  We know how hard it is to find a pair of shoes that fit just right. Instead of replacing them, let us restore them. Visit our shop in Milton Mall for honest advice and expert craftsmanship you can trust.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-16">
                  <Button variant="primary" className="text-base px-10 py-4.5 min-w-[220px]">
                    <Phone size={18} />
                    Call (905) 878-XXXX
                  </Button>
                  <Button variant="outline" className="text-base px-10 py-4.5 min-w-[220px]">
                    <MapPin size={18} />
                    Find Us in the Mall
                  </Button>
                </div>
                
                <div className="grid grid-cols-3 gap-8 pt-10 border-t border-stone-200/60">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-leather">
                      <Star size={14} className="fill-leather" />
                      <span className="text-xs font-bold uppercase tracking-widest">5-Star</span>
                    </div>
                    <p className="text-[10px] text-stone-500 uppercase font-bold tracking-wider">Reputation</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-leather">
                      <ShieldCheck size={14} />
                      <span className="text-xs font-bold uppercase tracking-widest">Honest</span>
                    </div>
                    <p className="text-[10px] text-stone-500 uppercase font-bold tracking-wider">Service</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-leather">
                      <Zap size={14} />
                      <span className="text-xs font-bold uppercase tracking-widest">Fast</span>
                    </div>
                    <p className="text-[10px] text-stone-500 uppercase font-bold tracking-wider">Turnaround</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative"
              >
                <div className="relative z-10 rounded-2xl overflow-hidden shadow-premium border-[12px] border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=1200&auto=format&fit=crop" 
                    alt="Expert shoe repair craftsmanship" 
                    className="w-full aspect-[4/5] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Decorative element */}
                <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-leather/5 rounded-full blur-3xl -z-10"></div>
                <div className="absolute -top-12 -left-12 w-64 h-64 bg-beige-deep/10 rounded-full blur-3xl -z-10"></div>
                
                {/* Subtle Badge */}
                <div className="absolute -bottom-6 -left-6 z-20 bg-white border border-stone-100 px-6 py-4 rounded-xl shadow-premium hidden md:block">
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-1">Located in</p>
                  <p className="text-sm font-bold text-charcoal">Milton Mall, Level 1</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 3. Why People in Milton Trust This Shop */}
        <section id="about" className="py-24 bg-beige-soft">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <SectionHeading 
                title="Why People in Milton Trust This Shop" 
                subtitle="We’ve built our reputation on simple, honest service. When you bring an item to us, you know exactly what to expect."
                centered={true}
              />
              
              <div className="grid md:grid-cols-2 gap-12 mt-16">
                {[
                  { title: "Honest Pricing", desc: "We give you a straight answer on what can be fixed and what it will cost. No hidden fees or surprises." },
                  { title: "Skilled Repair Work", desc: "Decades of experience in traditional shoe and leather repair. We take pride in the quality of our work." },
                  { title: "Quick Turnaround", desc: "We know you need your items back. Most repairs are completed quickly so you can get back to your routine." },
                  { title: "Trusted by Local Customers", desc: "A family-run shop that has served Milton families for generations. Our customers keep coming back." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="flex-shrink-0 w-10 h-10 bg-leather/10 text-leather rounded-full flex items-center justify-center">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-charcoal mb-2">{item.title}</h3>
                      <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Services Section */}
        <section id="services" className="py-24 bg-cream">
          <div className="container mx-auto px-6">
            <SectionHeading 
              title="Expert Repair Services"
              subtitle="Whether it's your daily work boots or a favorite handbag, we give every item the care it deserves."
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Shoe Repair", desc: "New soles, heels, and protective layers to make your favorite pair feel like new again.", icon: <Hammer /> },
                { title: "Boot Repair", desc: "Expert care for work boots, winter boots, and high-end fashion footwear.", icon: <ShieldCheck /> },
                { title: "Heel Replacement", desc: "Fast, professional replacement for worn-down heels on any type of shoe.", icon: <Zap /> },
                { title: "Leather Repair", desc: "Careful stitching and structural repairs for jackets, coats, and leather gear.", icon: <Scissors /> },
                { title: "Handbag Repair", desc: "Restoring straps, zippers, and hardware on the bags you use every day.", icon: <Users /> },
                { title: "Stretching & Comfort", desc: "Professional stretching for a better fit and orthopedic adjustments for comfort.", icon: <CheckCircle2 /> },
                { title: "Minor Repairs", desc: "Belt adjustments, zipper fixes, and small repairs that extend the life of your items.", icon: <Scissors /> },
                { title: "Key Cutting", desc: "Quick, accurate key duplication while you run your errands in the mall.", icon: <Key /> },
              ].map((service, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group p-8 bg-white rounded-2xl border border-stone-100 shadow-soft hover:shadow-premium transition-all duration-500"
                >
                  <div className="w-12 h-12 bg-beige-soft text-leather rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold mb-3 text-charcoal">{service.title}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Testimonials Section */}
        <section id="reviews" className="py-24 bg-cream">
          <div className="container mx-auto px-6">
            <SectionHeading title="A Local Shop People Recommend" subtitle="We take pride in every repair. Here is what our customers have to say." />
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  text: "Amazing service and fair prices. They saved a pair of designer shoes I thought were done for. The results were perfect.",
                  author: "Sarah M.",
                  role: "Milton Resident"
                },
                { 
                  text: "I've been bringing my work boots here for years. Honest service and the work always lasts. A true local gem in the mall.",
                  author: "David R.",
                  role: "Local Customer"
                },
                { 
                  text: "The best leather repair around. They restored a vintage handbag that has huge sentimental value to me. Simply excellent work.",
                  author: "Linda K.",
                  role: "Milton Regular"
                }
              ].map((testimonial, i) => (
                <div key={i} className="p-8 bg-white rounded-2xl border border-stone-100 shadow-soft flex flex-col">
                  <div className="flex gap-1 mb-4 text-leather">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-stone-700 italic mb-8 flex-grow leading-relaxed text-sm">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-stone-100 rounded-full flex items-center justify-center text-stone-400 font-bold text-[10px]">
                      {testimonial.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-charcoal text-[13px]">{testimonial.author}</p>
                      <p className="text-[10px] text-stone-400 uppercase tracking-widest font-bold">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Before / After Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <SectionHeading 
              title="Quality Restoration" 
              subtitle="See how we restore worn-out favorites to their former glory."
            />
            <div className="grid md:grid-cols-2 gap-12">
              {[
                { 
                  title: "Heel & Sole Restoration", 
                  desc: "A complete structural rebuild to extend the life of a favorite pair.",
                  before: "https://images.unsplash.com/photo-1542280756-74b2f55e73ab?q=80&w=600&auto=format&fit=crop",
                  after: "https://images.unsplash.com/photo-1511499008188-057b85193cc4?q=80&w=600&auto=format&fit=crop"
                },
                { 
                  title: "Leather Conditioning", 
                  desc: "Restoring the natural color and moisture to aged leather boots.",
                  before: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=600&auto=format&fit=crop",
                  after: "https://images.unsplash.com/photo-1520639889313-7272a74b1c73?q=80&w=600&auto=format&fit=crop"
                }
              ].map((item, i) => (
                <div key={i} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative group overflow-hidden rounded-2xl">
                      <img src={item.before} alt="Before" className="w-full aspect-[4/5] object-cover grayscale opacity-60 group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-charcoal/80 backdrop-blur-sm text-white text-[9px] uppercase font-bold tracking-widest rounded-full">Before</div>
                    </div>
                    <div className="relative group overflow-hidden rounded-2xl shadow-premium">
                      <img src={item.after} alt="After" className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
                      <div className="absolute top-4 left-4 px-3 py-1 bg-leather text-white text-[9px] uppercase font-bold tracking-widest rounded-full">After</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-charcoal mb-1">{item.title}</h3>
                    <p className="text-xs text-stone-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Visit Us Section */}
        <section id="visit" className="py-24 bg-cream">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-stretch">
              <div className="bg-white p-10 md:p-12 rounded-3xl shadow-soft border border-stone-100 flex flex-col justify-between">
                <div>
                  <SectionHeading title="Visit the Shop" centered={false} />
                  <div className="grid sm:grid-cols-2 gap-10">
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-leather">Location</h4>
                        <p className="text-charcoal font-medium leading-relaxed text-sm">
                          Milton Mall, Level 1<br />
                          55 Ontario St S<br />
                          Milton, ON L9T 2M3
                        </p>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-[10px] uppercase tracking-widest font-bold text-leather">Phone</h4>
                        <p className="text-charcoal font-medium text-sm">(905) 878-XXXX</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-[10px] uppercase tracking-widest font-bold text-leather">Store Hours</h4>
                      <div className="space-y-1 text-xs font-medium text-charcoal">
                        <div className="flex justify-between"><span>Mon - Fri</span> <span>10am - 8pm</span></div>
                        <div className="flex justify-between"><span>Saturday</span> <span>10am - 6pm</span></div>
                        <div className="flex justify-between"><span>Sunday</span> <span>11am - 5pm</span></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 mt-12">
                  <Button variant="primary" className="flex-1">
                    <Phone size={16} />
                    Call Us
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <MapPin size={16} />
                    Directions
                  </Button>
                </div>
              </div>
              
              <div className="rounded-3xl overflow-hidden shadow-premium relative min-h-[350px]">
                <img 
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop" 
                  alt="Milton Map" 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-20"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-beige-deep/40 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white p-6 rounded-2xl shadow-premium text-center max-w-xs">
                    <div className="w-10 h-10 bg-leather text-white rounded-full flex items-center justify-center mx-auto mb-3">
                      <MapPin size={20} />
                    </div>
                    <h4 className="font-bold text-charcoal mb-1">Milton Mall</h4>
                    <p className="text-[10px] text-stone-500 leading-relaxed">Find us on the first floor, conveniently located for your errands.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Final CTA Section */}
        <section className="py-24 bg-charcoal text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-10"></div>
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">Give your favorites a second life.</h2>
              <p className="text-lg opacity-70 max-w-xl mx-auto mb-10 text-balance">
                Stop by the shop today or give us a call. We’re here to help you restore the shoes, boots, and leather goods you aren't ready to part with.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" className="bg-white text-charcoal hover:bg-beige-soft text-base px-10 py-4">
                  <Phone size={18} />
                  Call (905) 878-XXXX
                </Button>
                <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 text-base px-10 py-4">
                  Visit Us Today
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="bg-cream border-t border-stone-200 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="max-w-sm">
              <a href="#" className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-leather rounded-full flex items-center justify-center text-white">
                  <Hammer size={14} />
                </div>
                <span className="text-xl font-serif font-bold tracking-tight text-charcoal">
                  Milton Mall <span className="text-leather/80">Shoe Repair</span>
                </span>
              </a>
              <p className="text-sm leading-relaxed text-stone-500">
                Milton's premier destination for expert shoe and leather restoration. Dedicated to preserving the items you love.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-12">
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-charcoal mb-6">Navigation</h4>
                <ul className="space-y-3 text-sm font-medium text-stone-500">
                  <li><a href="#services" className="hover:text-leather transition-colors">Services</a></li>
                  <li><a href="#reviews" className="hover:text-leather transition-colors">Reviews</a></li>
                  <li><a href="#about" className="hover:text-leather transition-colors">About Us</a></li>
                  <li><a href="#visit" className="hover:text-leather transition-colors">Location</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-charcoal mb-6">Contact</h4>
                <ul className="space-y-3 text-sm font-medium text-stone-500">
                  <li className="flex items-center gap-2"><Phone size={14} /> (905) 878-XXXX</li>
                  <li className="flex items-center gap-2"><MapPin size={14} /> Milton Mall, Level 1</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400">
              © {new Date().getFullYear()} Milton Mall Shoe Repair.
            </p>
            <Badge>Milton, ON</Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}
