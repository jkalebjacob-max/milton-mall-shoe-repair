/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Gallery images
import BeforeBlackShoe1 from './Shoe Repair Photos/BeforeBlackShoe1.png';
import AfterBlackShoe1 from './Shoe Repair Photos/AfterBlackShoe1.png';
import BeforeBootShoe3 from './Shoe Repair Photos/BeforeBootShoe3.png';
import AfterBootShoe3 from './Shoe Repair Photos/AfterBootShoe3.png';
import GucciRepaired from './Shoe Repair Photos/Gucci Repaired.webp';
import ChanelBagsRepaired from './Shoe Repair Photos/Chanel Bags Repaired.webp';
import DGbagRepaired from './Shoe Repair Photos/DGbagRepaired.webp';
import SnowBootsRepaired from './Shoe Repair Photos/SnowBootsRepaired.webp';
import InsideOfTheShop from './Shoe Repair Photos/InsideOfTheShop.webp';
import ShoeRepairOutside from './Shoe Repair Photos/ShoeRepairOutside.webp';
import {
  Phone,
  MapPin,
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
} from 'lucide-react';

// --- Components ---

const Button = ({
  children,
  variant = 'primary',
  className = '',
  href,
  ...props
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark-glass';
  className?: string;
  href?: string;
  [key: string]: any;
}) => {
  const baseStyles = "px-7 py-3.5 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2 text-sm tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-leather/50 focus-visible:ring-offset-2";
  const variants = {
    primary: "bg-leather text-white hover:bg-leather-dark shadow-soft hover:shadow-premium active:scale-[0.98]",
    secondary: "bg-beige-deep text-charcoal hover:bg-stone-300 active:scale-[0.98]",
    outline: "border border-leather/30 text-leather hover:bg-leather hover:text-white active:scale-[0.98]",
    ghost: "text-charcoal hover:bg-stone-100",
    'dark-glass': "border border-white/20 text-white hover:bg-white/10 active:scale-[0.98]",
  };
  const classes = `${baseStyles} ${variants[variant]} ${className}`;
  if (href) {
    return <a href={href} className={classes} {...props}>{children}</a>;
  }
  return <button className={classes} {...props}>{children}</button>;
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

const BeforeAfterCard = ({
  before,
  after,
  title,
  desc,
  index = 0,
}: {
  before: string;
  after: string;
  title: string;
  desc: string;
  index?: number;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef       = useRef<number>(0);
  const targetRef    = useRef(50);   // where cursor wants to be (%)
  const currentRef   = useRef(50);   // where animation currently is (%)
  const runningRef   = useRef(false); // RAF only fires when needed

  const [position,   setPosition]   = useState(50);
  const [isHovering, setIsHovering] = useState(false);

  // Kick off a RAF loop only when target ≠ current; stops itself when done.
  const scheduleRaf = () => {
    if (runningRef.current) return;
    runningRef.current = true;

    const tick = () => {
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) < 0.05) {
        // Close enough — snap and stop.
        currentRef.current = targetRef.current;
        setPosition(targetRef.current);
        runningRef.current = false;
        return;
      }
      currentRef.current += diff * 0.13; // 13% lerp — snappy but smooth
      setPosition(currentRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  // Cancel any in-flight RAF when the card unmounts.
  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    targetRef.current = Math.max(4, Math.min(96, ((e.clientX - left) / width) * 100));
    scheduleRaf();
  };

  const handleMouseLeave = () => {
    targetRef.current = 50; // animate back to centre
    setIsHovering(false);
    scheduleRaf();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl overflow-hidden border border-white/10 shadow-dark-card"
    >
      {/* ── Comparison viewport ── */}
      <div
        ref={containerRef}
        className="relative aspect-[3/4] overflow-hidden select-none cursor-col-resize touch-none"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={handleMouseLeave}
      >
        {/* AFTER — base layer, always full-width */}
        <img
          src={after}
          alt="After repair"
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <span className="absolute top-3 right-3 z-10 px-3 py-1 bg-leather text-white text-[9px] uppercase font-bold tracking-widest rounded-full pointer-events-none">
          After
        </span>

        {/* BEFORE — overlay clipped from the right by (100 − position)% */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={before}
            alt="Before repair"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.88]"
          />
          <span className="absolute top-3 left-3 z-10 px-3 py-1 bg-black/70 backdrop-blur-sm text-white/80 text-[9px] uppercase font-bold tracking-widest rounded-full pointer-events-none">
            Before
          </span>
        </div>

        {/* Divider line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-px bg-white/70 z-20 pointer-events-none"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        />

        {/* Circular handle */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 z-30 pointer-events-none"
          style={{ left: `${position}%`, transform: 'translate(-50%, -50%)' }}
        >
          <div className={`w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center transition-transform duration-200 ease-out ${isHovering ? 'scale-110' : 'scale-100'}`}>
            {/* Left/right chevrons in leather brown */}
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M3.5 1L1 5L3.5 9"   stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10.5 1L13 5L10.5 9" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* Hint pill — fades out on first hover, stays for mobile */}
        <div
          aria-hidden="true"
          className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 bg-black/50 backdrop-blur-sm text-white/60 text-[9px] uppercase font-bold tracking-widest rounded-full pointer-events-none whitespace-nowrap transition-opacity duration-500 ${isHovering ? 'opacity-0' : 'opacity-100'}`}
        >
          ← move to compare →
        </div>
      </div>

      {/* Caption */}
      <div className="px-6 py-5 bg-white/[0.04] border-t border-white/10">
        <h3 className="text-white font-bold text-sm">{title}</h3>
        <p className="text-white/55 text-xs mt-1">{desc}</p>
      </div>
    </motion.div>
  );
};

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
    { name: 'Visit Us', href: '#find-us' },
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
            <span className={`text-lg md:text-xl font-serif font-bold tracking-tight transition-colors duration-500 ${isScrolled ? 'text-charcoal' : 'text-white'}`}>
              Milton Mall <span className="text-leather/80">Shoe Repair</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[13px] font-semibold uppercase tracking-widest transition-colors duration-300 ${isScrolled ? 'text-charcoal/70 hover:text-leather' : 'text-white/70 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" href="tel:+19058780000" className="py-2.5 px-6">
              <Phone size={14} />
              Call Now
            </Button>
          </nav>

          {/* Mobile Toggle */}
          <button
            className={`lg:hidden p-2 rounded-full transition-colors ${isScrolled ? 'text-charcoal hover:bg-stone-100' : 'text-white hover:bg-white/10'}`}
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
                <Button variant="primary" href="tel:+19058780000" className="w-full mt-4">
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
        <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-40 overflow-hidden bg-[#1c1917]">
          {/* Background depth layers */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1c1917] via-[#1a1714] to-[#111009] -z-10" />
          <div className="absolute top-0 right-0 w-2/3 h-full bg-gradient-to-l from-leather/[0.06] to-transparent -z-10" />
          <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-black/30 to-transparent -z-10" />

          <div className="container mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

              {/* Left: Content */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="max-w-xl"
              >
                <div className="inline-flex items-center gap-3 mb-8">
                  <span className="w-12 h-px bg-leather" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-leather/80">
                    Milton Mall Shoe Repair
                  </span>
                </div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-8 tracking-tight">
                  Bring Your Favorite <br />
                  <span className="text-leather italic font-medium">Shoes Back to Life</span>
                </h1>

                <p className="text-lg md:text-xl text-white/70 mb-12 leading-relaxed">
                  We know how hard it is to find a pair of shoes that fit just right. Instead of replacing them, let us restore them — with expert craftsmanship you can trust, right inside Milton Mall.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-16">
                  <Button variant="primary" href="tel:+19058780000" className="text-base px-10 py-4 min-w-[220px]">
                    <Phone size={18} />
                    Call (905) 878-XXXX
                  </Button>
                  <Button variant="dark-glass" href="#find-us" className="text-base px-10 py-4 min-w-[220px]">
                    <MapPin size={18} />
                    Get Directions
                  </Button>
                </div>

                <div className="grid grid-cols-3 gap-8 pt-10 border-t border-white/10">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-leather">
                      <Star size={14} className="fill-leather" />
                      <span className="text-xs font-bold uppercase tracking-widest text-white">5-Star</span>
                    </div>
                    <p className="text-[10px] text-white/45 uppercase font-bold tracking-wider">Reputation</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-leather">
                      <ShieldCheck size={14} />
                      <span className="text-xs font-bold uppercase tracking-widest text-white">Honest</span>
                    </div>
                    <p className="text-[10px] text-white/45 uppercase font-bold tracking-wider">Service</p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-leather">
                      <Zap size={14} />
                      <span className="text-xs font-bold uppercase tracking-widest text-white">Fast</span>
                    </div>
                    <p className="text-[10px] text-white/45 uppercase font-bold tracking-wider">Turnaround</p>
                  </div>
                </div>
              </motion.div>

              {/* Right: Real Storefront Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="relative hidden lg:block"
              >
                {/* Ambient leather glow */}
                <div className="absolute -inset-6 bg-leather/10 rounded-3xl blur-3xl -z-10" />

                <div className="relative z-10 rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-dark-card">
                  {/* Cinematic bottom gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent z-10 pointer-events-none" />
                  <img
                    src={ShoeRepairOutside}
                    alt="Milton Mall Shoe Repair — our storefront"
                    className="w-full aspect-[4/5] object-cover"
                  />
                </div>

                {/* Soft corner blurs */}
                <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-leather/15 rounded-full blur-3xl -z-10" />
                <div className="absolute -top-10 -left-10 w-48 h-48 bg-white/[0.03] rounded-full blur-3xl -z-10" />

                {/* Location badge */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="absolute -bottom-5 -left-5 z-20 bg-[#1c1917]/95 backdrop-blur-sm border border-white/15 px-5 py-4 rounded-xl shadow-dark-card flex items-center gap-3"
                >
                  <div className="w-8 h-8 bg-leather rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={13} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-white/55 mb-0.5">Located in</p>
                    <p className="text-sm font-bold text-white leading-none">Milton Mall, Level 1</p>
                  </div>
                </motion.div>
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

        {/* 7. Before & After Gallery */}
        <section className="py-24 bg-[#1c1917]">
          <div className="max-w-6xl mx-auto px-6">

            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 mb-6">
                <span className="w-8 h-px bg-leather/60"></span>
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-leather/70">Our Work</span>
                <span className="w-8 h-px bg-leather/60"></span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 text-balance">
                Our Work Speaks for Itself
              </h2>
              <p className="text-lg text-white/65 max-w-xl mx-auto text-balance">
                Real repairs completed for customers in Milton. Quality craftsmanship you can trust.
              </p>
              <div className="h-px w-12 bg-leather/30 mt-8 mx-auto"></div>
            </div>

            {/* Before & After Cards — interactive cursor-follow reveal */}
            <div className="grid md:grid-cols-2 gap-8 mb-20">
              <BeforeAfterCard
                before={BeforeBlackShoe1}
                after={AfterBlackShoe1}
                title="Black Dress Shoe Restoration"
                desc="Full polish, welt repair, and sole re-adhesion"
                index={0}
              />
              <BeforeAfterCard
                before={BeforeBootShoe3}
                after={AfterBootShoe3}
                title="Boot Heel & Sole Rebuild"
                desc="New heel block, resoled, and edge dressed"
                index={1}
              />
            </div>

            {/* Featured Repairs */}
            <p className="text-center text-[10px] uppercase tracking-[0.3em] font-bold text-white/45 mb-8">
              Featured Repairs
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
              {[
                { src: GucciRepaired,       label: "Gucci Loafer Restoration" },
                { src: ChanelBagsRepaired,  label: "Chanel Bag Repair" },
                { src: DGbagRepaired,       label: "D&G Bag Restoration" },
                { src: SnowBootsRepaired,   label: "Snow Boot Overhaul" },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="group relative rounded-xl overflow-hidden border border-white/10 shadow-dark-card"
                >
                  <img
                    src={item.src}
                    alt={item.label}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <p className="text-white text-xs font-semibold leading-snug">{item.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Shop Images */}
            <div className="border-t border-white/10 pt-16">
              <p className="text-center text-[10px] uppercase tracking-[0.3em] font-bold text-white/45 mb-8">
                Visit us inside Milton Mall
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                {[InsideOfTheShop, ShoeRepairOutside].map((src, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group rounded-2xl overflow-hidden border border-white/10 shadow-dark-card"
                  >
                    <img
                      src={src}
                      alt="Milton Mall Shoe Repair shop"
                      className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* 9. Visit Us / Find Us Section */}
        <section id="find-us" className="py-24 bg-cream scroll-mt-20">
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
                  <Button variant="primary" href="tel:+19058780000" className="flex-1">
                    <Phone size={16} />
                    Call Us
                  </Button>
                  <Button variant="outline" href="https://maps.google.com/?q=Milton+Mall+Shoe+Repair" target="_blank" rel="noopener noreferrer" className="flex-1">
                    <MapPin size={16} />
                    Directions
                  </Button>
                </div>
              </div>
              
              <div className="w-full h-full min-h-[400px] rounded-3xl overflow-hidden shadow-premium">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2893.2803702581427!2d-79.8746204!3d43.517345799999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b6f144fade5af%3A0x261bc545532a1b1c!2sMilton%20Mall%20Shoe%20Repair!5e0!3m2!1sen!2sca!4v1775679168848!5m2!1sen!2sca"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Milton Mall Shoe Repair Map"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 10. Final CTA Section */}
        <section className="py-24 bg-[#1c1917] text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-leather/[0.08] via-transparent to-transparent pointer-events-none" />
          <div className="container mx-auto px-6 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-3 mb-8">
                <span className="w-8 h-px bg-leather/60" />
                <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-leather/70">Ready?</span>
                <span className="w-8 h-px bg-leather/60" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white text-balance">Give your favorites a second life.</h2>
              <p className="text-lg text-white/65 max-w-xl mx-auto mb-10 text-balance">
                Stop by the shop today or give us a call. We’re here to help you restore the shoes, boots, and leather goods you aren’t ready to part with.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" href="tel:+19058780000" className="text-base px-10 py-4">
                  <Phone size={18} />
                  Call (905) 878-XXXX
                </Button>
                <Button variant="dark-glass" href="#find-us" className="text-base px-10 py-4">
                  <MapPin size={18} />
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
                  <li><a href="#find-us" className="hover:text-leather transition-colors">Location</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-[10px] uppercase tracking-widest font-bold text-charcoal mb-6">Contact</h4>
                <ul className="space-y-3 text-sm font-medium text-stone-500">
                  <li className="flex items-center gap-2"><Phone size={14} /><a href="tel:+19058780000" className="hover:text-leather transition-colors">(905) 878-XXXX</a></li>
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
