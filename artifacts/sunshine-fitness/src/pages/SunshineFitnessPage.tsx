import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Zap, Menu, X, ChevronDown, Users, Star, Award, LayoutGrid, 
  Wind, Heart, Leaf, Dumbbell, Flame, User, CheckCircle, 
  Instagram, Youtube, MessageCircle, MapPin, Clock, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// Reusable components
const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-center">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-5xl md:text-7xl font-heading text-white tracking-wider"
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-muted-foreground mt-4 max-w-2xl mx-auto uppercase tracking-widest text-sm"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
      className="h-1 w-24 bg-primary mx-auto mt-6"
    />
  </div>
);

export default function SunshineFitnessPage() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Preloader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    
    // Scroll listener
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black font-sans overflow-x-hidden">
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                duration: 0.8,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="flex items-center gap-4"
            >
              <Zap className="w-12 h-12 text-primary" />
              <h1 className="text-4xl md:text-6xl font-heading text-primary tracking-widest">
                SUNSHINE FITNESS
              </h1>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. Sticky Navigation Bar */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled ? 'bg-black border-b-2 border-primary py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
            <Zap className="w-8 h-8 text-primary" fill="currentColor" />
            <span className="text-2xl font-heading tracking-widest text-primary">SUNSHINE FITNESS</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {['Home', 'About', 'Services', 'Trainers', 'Schedule', 'Membership', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollTo(item.toLowerCase())}
                className="text-sm font-medium uppercase tracking-wider hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
            <Button 
              onClick={() => scrollTo('contact')}
              className="bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-wider rounded-full px-8 py-6 text-sm animate-pulse shadow-[0_0_15px_rgba(255,215,0,0.5)] hover:shadow-[0_0_25px_rgba(255,215,0,0.8)] transition-all"
            >
              FREE TRIAL
            </Button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-primary" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-8 h-8" />
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-primary flex flex-col p-6"
          >
            <div className="flex justify-end">
              <button onClick={() => setMobileMenuOpen(false)} className="text-black p-2">
                <X className="w-10 h-10" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center flex-1 gap-8">
              {['Home', 'About', 'Services', 'Trainers', 'Schedule', 'Membership', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-3xl font-heading text-black hover:text-white transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Particles / Background styling */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-900/20 via-black to-black z-0"></div>
        <div className="absolute inset-0 opacity-20 z-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 2.2 }}
            className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-black/50 backdrop-blur"
          >
            <Star className="w-4 h-4 text-primary" fill="currentColor" />
            <span className="text-sm font-medium tracking-widest text-primary uppercase">Nalasopara's Premier Fitness Hub</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            className="text-6xl md:text-[100px] leading-[0.85] font-heading mb-6 tracking-tight text-shadow-glow"
          >
            WHERE CHAMPIONS <br />
            <span className="text-primary">ARE BUILT</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light"
          >
            Nalasopara's Most Trusted Fitness Destination — 4.9★ Rated by 248 Members. Fully air-conditioned, expert trainers, and a community that pushes you further.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button onClick={() => scrollTo('contact')} className="bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-wider rounded-none px-10 py-8 text-lg border-2 border-primary">
              START FREE TRIAL
            </Button>
            <Button onClick={() => scrollTo('services')} variant="outline" className="bg-transparent hover:bg-primary/10 text-primary border-2 border-primary font-bold uppercase tracking-wider rounded-none px-10 py-8 text-lg">
              EXPLORE PROGRAMS
            </Button>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-primary cursor-pointer z-10"
          onClick={() => scrollTo('about')}
        >
          <ChevronDown className="w-10 h-10" />
        </motion.div>
      </section>

      {/* 3. Stats Bar */}
      <section className="bg-black border-y border-border py-12 relative z-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-primary/20">
            {[
              { icon: Users, value: "500+", label: "Active Members" },
              { icon: Star, value: "4.9★", label: "Google Rating" },
              { icon: Award, value: "8+", label: "Expert Trainers" },
              { icon: LayoutGrid, value: "10+", label: "Fitness Programs" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center justify-center p-4"
              >
                <stat.icon className="w-8 h-8 text-primary mb-4" />
                <div className="text-4xl md:text-5xl font-heading text-white">{stat.value}</div>
                <div className="text-muted-foreground uppercase tracking-widest text-xs mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. About Section */}
      <section id="about" className="py-24 bg-card border-l-4 border-l-primary relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-heading mb-6">NOT JUST A GYM. <br/><span className="text-primary">A TRANSFORMATION HUB.</span></h2>
              <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                Located in the heart of Nalasopara East, Sunshine Fitness is the area's premier fully air-conditioned fitness center. We believe that true fitness is built on discipline, proper guidance, and a supportive environment.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Whether you're stepping into a gym for the very first time or you're an advanced athlete prepping for a competition, our facility is equipped with top-of-the-line machinery and trainers who actually care about your progress.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid sm:grid-cols-2 gap-4"
            >
              {[
                { icon: Wind, title: "Fully AC", desc: "Climate controlled for your comfort" },
                { icon: Star, title: "Top Rated", desc: "Highest reviewed gym in the area" },
                { icon: Heart, title: "Beginner Friendly", desc: "Judgement-free training zone" },
                { icon: Leaf, title: "Nutrition", desc: "Expert diet consulting available" }
              ].map((feature, i) => (
                <div key={i} className="bg-black p-6 border border-border hover:border-primary/50 hover-glow transition-all">
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-heading mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Services Section */}
      <section id="services" className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Push Your Limits">WHAT WE OFFER</SectionHeading>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Dumbbell, title: "Weight Training", desc: "Free weights and machines for pure strength building." },
              { icon: Flame, title: "CrossFit", desc: "High-intensity functional movements for ultimate endurance." },
              { icon: Heart, title: "Cardio Training", desc: "Modern treadmills, ellipticals, and bikes for stamina." },
              { icon: Leaf, title: "Nutrition Consulting", desc: "Customized diet plans tailored to your specific goals." },
              { icon: User, title: "Personal Training", desc: "1-on-1 coaching for accelerated and guaranteed results." },
              { icon: Zap, title: "Fat Loss Specialist", desc: "Targeted programs designed specifically for weight management." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card p-8 border border-border hover:-translate-y-2 hover:border-primary box-shadow-glow transition-all duration-300 group"
              >
                <service.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-heading mb-3 uppercase">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-primary text-black p-8 text-center"
          >
            <h3 className="text-3xl md:text-4xl font-heading">BEGINNER FRIENDLY ENVIRONMENT — START TODAY WITH ZERO EXPERIENCE</h3>
          </motion.div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-24 bg-[#111]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-16">
            {[
              { title: "AIR CONDITIONED COMFORT", desc: "Train in a fully climate-controlled environment. No more suffocating heat—focus entirely on your workout.", align: "left" },
              { title: "EXPERT CERTIFIED TRAINERS", desc: "Personalized attention every session. Our trainers don't just count reps; they correct form and build strategies.", align: "right" },
              { title: "PROVEN RESULTS", desc: "500+ transformations and counting. We let our members' results speak for the quality of our facility.", align: "left" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: item.align === 'left' ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${item.align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8 md:gap-16`}
              >
                <div className="flex-1 w-full relative">
                  <div className="absolute inset-0 bg-primary translate-x-3 translate-y-3 -z-10"></div>
                  <img src={`https://placehold.co/600x400/111111/FFD700?text=SUNSHINE+FITNESS`} alt={item.title} className="w-full h-auto object-cover border-2 border-border" />
                </div>
                <div className="flex-1 space-y-4">
                  <CheckCircle className="w-12 h-12 text-primary" />
                  <h3 className="text-4xl font-heading text-white">{item.title}</h3>
                  <p className="text-gray-400 text-lg">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Trainers Section */}
      <section id="trainers" className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Learn From The Best">MEET YOUR COACHES</SectionHeading>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "RAHUL", spec: "Weight Training & Powerlifting", bio: "Former state powerlifter. Focuses on pure strength and form." },
              { name: "PRIYA", spec: "Fat Loss & Cardio Specialist", bio: "Certified nutritionist. Expert in sustainable weight management." },
              { name: "AMIT", spec: "CrossFit & Functional Fitness", bio: "High energy, high impact. Brings athletic performance to everyday fitness." }
            ].map((trainer, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-card p-8 border border-border text-center hover:-translate-y-4 hover:border-primary hover-glow transition-all duration-300"
              >
                <div className="w-48 h-48 mx-auto rounded-full border-4 border-primary p-1 mb-6">
                  <img src={`https://placehold.co/300x300/111111/FFD700?text=COACH+${trainer.name}`} alt={trainer.name} className="w-full h-full rounded-full object-cover" />
                </div>
                <h3 className="text-3xl font-heading mb-1">{trainer.name}</h3>
                <p className="text-primary font-medium tracking-wide uppercase text-sm mb-4">{trainer.spec}</p>
                <p className="text-gray-400 mb-6">{trainer.bio}</p>
                <a href="#" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black border border-primary text-primary hover:bg-primary hover:text-black transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Schedule */}
      <section id="schedule" className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Plan Your Week">WEEKLY SCHEDULE</SectionHeading>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto overflow-x-auto"
          >
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-primary text-black text-xl font-heading tracking-wider">
                  <th className="p-4 border border-black">Days</th>
                  <th className="p-4 border border-black">Time</th>
                  <th className="p-4 border border-black">Class / Focus</th>
                  <th className="p-4 border border-black">Trainer</th>
                </tr>
              </thead>
              <tbody className="text-gray-300">
                {[
                  { days: "Mon / Wed / Fri", time: "6:00 AM", class: "CrossFit", trainer: "Coach Amit" },
                  { days: "Mon - Sat", time: "7:00 AM", class: "Weight Training", trainer: "Coach Rahul" },
                  { days: "Tue / Thu / Sat", time: "8:00 AM", class: "Fat Loss Cardio", trainer: "Coach Priya" },
                  { days: "Daily", time: "9:00 AM", class: "Personal Training", trainer: "By Appointment" },
                  { days: "Mon / Wed / Fri", time: "6:00 PM", class: "Beginner Batch", trainer: "Coach Rahul" },
                  { days: "Tue / Thu", time: "7:00 PM", class: "Nutrition Workshop", trainer: "Consulting" },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-black" : "bg-[#111]"}>
                    <td className="p-4 font-medium">{row.days}</td>
                    <td className="p-4 text-primary font-bold">{row.time}</td>
                    <td className="p-4 uppercase tracking-wider text-sm">{row.class}</td>
                    <td className="p-4">{row.trainer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* 9. Membership Pricing */}
      <section id="membership" className="py-24 bg-black">
        <div className="container mx-auto px-4">
          <SectionHeading subtitle="Invest In Yourself">CHOOSE YOUR PLAN</SectionHeading>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {[
              { 
                name: "BASIC", price: "1,200", 
                features: ["Weight Training Access", "Locker Room", "Basic Nutrition Tips", "Standard AC Floor Access"] 
              },
              { 
                name: "PRO", price: "2,000", popular: true,
                features: ["Everything in Basic", "CrossFit + Cardio Classes", "1 Monthly Nutrition Consult", "Personal Progress Tracking"] 
              },
              { 
                name: "ELITE", price: "3,500", 
                features: ["Everything in Pro", "Daily Personal Training", "Custom Meal Plan", "Priority Trainer Access", "Body Composition Analysis"] 
              }
            ].map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className={`relative border ${plan.popular ? 'border-primary bg-primary text-black transform md:-translate-y-4 shadow-[0_0_30px_rgba(255,215,0,0.2)]' : 'border-border bg-card text-white'} p-8 text-center flex flex-col h-full`}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-primary border border-primary px-4 py-1 text-xs font-bold tracking-widest uppercase rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-3xl font-heading mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold">₹{plan.price}</span>
                  <span className={plan.popular ? "text-black/70" : "text-gray-400"}>/mo</span>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1 text-left">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 ${plan.popular ? 'text-black' : 'text-primary'}`} />
                      <span className={plan.popular ? 'font-medium' : 'text-gray-300'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full font-bold uppercase tracking-wider py-6 rounded-none ${plan.popular ? 'bg-black text-primary hover:bg-black/90' : 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-black'}`}
                  onClick={() => scrollTo('contact')}
                >
                  GET STARTED
                </Button>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12 text-primary tracking-widest uppercase text-sm">
            Save 20% on Annual Plans — Ask at Reception
          </div>
        </div>
      </section>

      {/* 10. Testimonials */}
      <section className="py-24 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeading subtitle="Don't Just Take Our Word For It">WHAT OUR MEMBERS SAY</SectionHeading>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { text: "Best gym in Nalasopara. The trainers are incredibly supportive and the AC makes every session comfortable.", author: "Rohan M." },
              { text: "Lost 12kg in 3 months with the Fat Loss program. Couldn't be happier with the results and guidance.", author: "Sneha P." },
              { text: "As a complete beginner I was nervous — but the coaches made me feel at home from day one.", author: "Vikram S." }
            ].map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-black p-8 border border-border relative"
              >
                <div className="text-6xl text-primary/20 font-serif absolute top-4 left-4 leading-none">"</div>
                <div className="flex text-primary mb-4 relative z-10">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5" fill="currentColor" />)}
                </div>
                <p className="text-gray-300 mb-6 relative z-10 text-lg italic">"{review.text}"</p>
                <div className="font-heading tracking-widest text-white text-xl uppercase">— {review.author}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black border border-primary/30">
              <Star className="w-5 h-5 text-primary" fill="currentColor" />
              <span className="font-bold text-white tracking-wider">4.9★ ON GOOGLE</span>
              <span className="text-gray-400">— 248 REVIEWS</span>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Contact */}
      <section id="contact" className="py-24 bg-black">
        <div className="container mx-auto px-4 max-w-6xl">
          <SectionHeading subtitle="Take The First Step">START YOUR FREE TRIAL TODAY</SectionHeading>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-card p-8 border border-border"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium tracking-wider text-gray-300 uppercase">Full Name</label>
                  <Input placeholder="John Doe" className="bg-black border-border focus-visible:ring-primary rounded-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium tracking-wider text-gray-300 uppercase">Phone Number</label>
                  <Input placeholder="8208771422" type="tel" className="bg-black border-border focus-visible:ring-primary rounded-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium tracking-wider text-gray-300 uppercase">Primary Goal</label>
                  <select className="flex h-10 w-full rounded-none border border-border bg-black px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                    <option>Weight Loss</option>
                    <option>Muscle Gain</option>
                    <option>General Fitness</option>
                    <option>CrossFit</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium tracking-wider text-gray-300 uppercase">Message (Optional)</label>
                  <Textarea placeholder="Any specific requirements?" className="bg-black border-border focus-visible:ring-primary rounded-none min-h-[100px]" />
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-black font-bold uppercase tracking-wider rounded-none py-6 text-lg animate-pulse">
                  CLAIM FREE TRIAL
                </Button>
              </form>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {[
                { icon: Phone, title: "Call Us", text: "8208771422" },
                { icon: MapPin, title: "Location", text: "Nalasopara East, Maharashtra" },
                { icon: Clock, title: "Hours", text: "Open 5:00 AM – 10:00 PM Daily" },
                { icon: Star, title: "Rating", text: "4.9★ Google Rated" }
              ].map((info, i) => (
                <div key={i} className="flex items-center gap-6 bg-card p-6 border border-border">
                  <div className="w-14 h-14 bg-black border border-primary flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-heading text-xl text-white mb-1">{info.title}</div>
                    <div className="text-gray-400 font-medium">{info.text}</div>
                  </div>
                </div>
              ))}
              
              <div className="w-full h-64 bg-card border border-border mt-6">
                <iframe 
                  src="https://maps.google.com/maps?q=Nalasopara+East&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale invert opacity-80 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 12. Footer */}
      <footer className="bg-black border-t border-primary/50 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
            <div className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary" fill="currentColor" />
              <span className="text-3xl font-heading tracking-widest text-white">SUNSHINE FITNESS</span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6">
              {['Home', 'About', 'Services', 'Trainers', 'Contact'].map((item) => (
                <button 
                  key={item} 
                  onClick={() => scrollTo(item.toLowerCase())}
                  className="text-primary hover:text-white uppercase tracking-wider font-medium text-sm transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              {[Instagram, Youtube, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-black transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="text-center pt-8 border-t border-border text-gray-500 text-sm font-medium tracking-wider">
            © 2025 SUNSHINE FITNESS. ALL RIGHTS RESERVED. | NALASOPARA EAST
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a 
        href="https://wa.me/918208771422" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-black shadow-[0_0_20px_rgba(255,215,0,0.5)] hover:shadow-[0_0_30px_rgba(255,215,0,0.8)] hover:scale-110 transition-all duration-300 animate-pulse group"
      >
        <MessageCircle className="w-8 h-8" fill="currentColor" />
        <span className="absolute right-full mr-4 bg-black text-primary border border-primary px-3 py-1 text-xs font-bold tracking-widest uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat With Us
        </span>
      </a>
    </div>
  );
}
