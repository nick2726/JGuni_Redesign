"use client";
import React, { useState, useEffect, useRef } from 'react';

// --- CUSTOM ANIMATED COUNTER COMPONENT ---
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeProgress = progress * (2 - progress); 
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// --- TESTIMONIAL DATA ---
const ALUMNI_TESTIMONIALS = [
  { id: 1, name: 'Rahul Sharma', role: "B.Tech CS, Class of '24", text: "The practical approach to learning and the robust industry connections at JGUni completely transformed my career trajectory. I secured my dream job at a top tech firm before graduating.", color: "from-blue-400 to-indigo-500" },
  { id: 2, name: 'Aarti Patel', role: "MBA, Class of '23", text: "The campus infrastructure is world-class. The professors don't just teach; they mentor. The entrepreneurial ecosystem here helped me launch my own startup right out of college.", color: "from-purple-400 to-pink-500" },
  { id: 3, name: 'Vikram Singh', role: "B.Des, Class of '22", text: "The design studios at JGUni are phenomenal. The constant exposure to global design trends and visiting faculty gave me the portfolio I needed to land a role at a top agency.", color: "from-emerald-400 to-teal-500" },
  { id: 4, name: 'Priya Desai', role: "BBA, Class of '25", text: "From day one, the focus was on real-world problem solving. The case-study methodology and international exchange programs broadened my perspective immensely.", color: "from-orange-400 to-rose-500" }
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', program: 'School of Technology' });
  const [testimonialPage, setTestimonialPage] = useState(0);

  // --- INITIALIZATION & FIX FOR DARK MODE ---
  useEffect(() => {
    setMounted(true); // Fixes React Hydration error
    
    // Check initial theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }

    // Handle Loader
    const timer = setTimeout(() => setIsLoading(false), 1200);

    // Handle Scroll
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setIsDarkMode(true);
    }
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setFormStatus('loading');
    setTimeout(() => {
        setFormStatus('success');
        setFormData({ name: '', email: '', phone: '', program: 'School of Technology' });
    }, 1500); // Simulated API call
  };

  // Prevent hydration mismatch render
  if (!mounted) return null;

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 transition-colors duration-500">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-24 h-24 border-4 border-transparent border-t-blue-500 border-b-indigo-500 rounded-full animate-spin"></div>
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-full animate-pulse shadow-xl shadow-blue-500/50"></div>
        </div>
        <p className="mt-8 text-sm font-bold tracking-widest text-blue-500 dark:text-blue-400 uppercase animate-pulse">Loading JGUni...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300 scroll-smooth selection:bg-blue-600 selection:text-white">
      
      {/* --- NAVBAR --- */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex-shrink-0 flex items-center cursor-pointer group">
              <span className="text-3xl font-black bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:from-indigo-600 group-hover:to-blue-600 transition-all duration-500">JGUni.</span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              {['About', 'Programs', 'Testimonials'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 font-semibold transition-colors">
                  {item}
                </a>
              ))}
              <button onClick={toggleTheme} className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-yellow-400 hover:scale-110 transition-transform">
                {isDarkMode ? '🌞' : '🌙'}
              </button>
              <a href="#apply" className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-bold text-white bg-blue-600 rounded-full group hover:shadow-lg hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 active:scale-95">
                <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-indigo-600 rounded-full group-hover:w-56 group-hover:h-56"></span>
                <span className="relative">Apply Now</span>
              </a>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <button onClick={toggleTheme} className="p-2 text-xl">{isDarkMode ? '🌞' : '🌙'}</button>
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[0%] right-[10%] w-[35rem] h-[35rem] rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-[120px] animate-[pulse_6s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-[0%] left-[5%] w-[40rem] h-[40rem] rounded-full bg-purple-400/20 dark:bg-purple-600/10 blur-[120px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-center lg:text-left pt-10 lg:pt-0">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-bold text-sm shadow-sm backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
              </span>
              Admissions Open 2026-27
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              Shape Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">Future Today.</span>
            </h1>
            <p className="max-w-2xl mx-auto lg:mx-0 text-xl text-slate-600 dark:text-slate-400 mb-10 font-medium">
              A premier institution dedicated to innovation, research, and holistic development designed for the modern world.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-5">
              <a href="#programs" className="relative inline-flex items-center justify-center px-8 py-4 overflow-hidden font-bold text-white bg-blue-600 rounded-full group hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-1">
                  <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-indigo-600 rounded-full group-hover:w-72 group-hover:h-72"></span>
                  <span className="relative flex items-center">Explore Programs <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg></span>
                </a>
                <a href="#about" className="px-8 py-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md text-slate-800 dark:text-slate-200 border-2 border-slate-200 dark:border-slate-700 rounded-full font-bold shadow-sm hover:border-blue-400 dark:hover:border-blue-500 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300">
                  Discover Campus
                </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden md:block perspective-1000">
            <div className="relative w-full aspect-square max-w-md mx-auto">
               <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full opacity-90 blur-lg animate-[pulse_4s_ease-in-out_infinite]"></div>
               <div className="absolute inset-4 bg-slate-50 dark:bg-slate-900 rounded-full z-10 flex items-center justify-center border border-slate-200 dark:border-slate-800 shadow-xl">
                  <div className="text-center p-8">
                     <span className="text-8xl block mb-4">🎓</span>
                     <h3 className="text-2xl font-black text-slate-900 dark:text-white">JG University</h3>
                  </div>
               </div>
               
               <div className="absolute -left-10 bottom-20 z-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-white/20 dark:border-slate-700 p-4 rounded-2xl shadow-2xl animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1,2,3].map(i => <div key={i} className={`w-10 h-10 rounded-full border-2 border-white dark:border-slate-800 ${['bg-blue-400','bg-purple-400','bg-indigo-400'][i-1]}`}></div>)}
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 dark:text-white">10,000+</p>
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Active Students</p>
                    </div>
                  </div>
               </div>

               <div className="absolute -right-8 top-10 z-20 bg-white/90 dark:bg-slate-800/90 backdrop-blur-lg border border-white/20 dark:border-slate-700 p-4 rounded-2xl shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-300">
                  <p className="text-sm font-bold text-blue-600 dark:text-blue-400">🏆 Ranked #1</p>
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">For Innovation 2025</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- STATS SECTION --- */}
      <section className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 mb-32">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border border-white/40 dark:border-slate-700/50">
          <div><div className="text-5xl font-black text-blue-600 dark:text-blue-500 mb-2"><AnimatedCounter end={100} suffix="+" /></div><p className="text-slate-500 font-bold uppercase tracking-wider text-xs">Acres of Campus</p></div>
          <div className="border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-700 pt-8 md:pt-0"><div className="text-5xl font-black text-indigo-600 dark:text-indigo-400 mb-2"><AnimatedCounter end={50} suffix="+" /></div><p className="text-slate-500 font-bold uppercase tracking-wider text-xs">Advanced Programs</p></div>
          <div className="border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-700 pt-8 md:pt-0"><div className="text-5xl font-black text-purple-600 dark:text-purple-400 mb-2"><AnimatedCounter end={95} suffix="%" /></div><p className="text-slate-500 font-bold uppercase tracking-wider text-xs">Placement Rate</p></div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 bg-white dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group perspective-1000">
             <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
             <div className="relative aspect-[4/3] bg-slate-100 dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl flex items-center justify-center transform group-hover:scale-[1.02] transition-transform duration-700">
                <div className="text-center p-8">
                  <svg className="w-16 h-16 mx-auto text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                  <span className="text-slate-500 font-bold text-lg">State-of-the-Art Campus</span>
                </div>
             </div>
          </div>
          <div>
            <div className="flex items-center gap-4 mb-4">
               <span className="w-12 h-1 bg-blue-600 rounded-full"></span>
               <h2 className="text-blue-600 font-extrabold uppercase tracking-widest text-sm">About Us</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Empowering minds,<br/>transforming lives.</h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">JG University bridges the gap between traditional education and modern industry demands through innovative pedagogy, world-class infrastructure, and a globally recognized curriculum.</p>
            <ul className="space-y-5 mb-10">
              {['Industry-Aligned Curriculum', 'Global Exchange Programs', '100% Placement Assistance'].map((t) => (
                <li key={t} className="flex items-center font-bold text-lg group">
                  <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-full mr-4 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* --- PROGRAMS SECTION --- */}
      <section id="programs" className="py-32 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
             <div className="flex items-center justify-center gap-4 mb-4">
                <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
                <h2 className="text-blue-600 font-extrabold uppercase tracking-widest text-sm">Academics</h2>
                <span className="w-8 h-1 bg-blue-600 rounded-full"></span>
              </div>
            <h3 className="text-4xl md:text-5xl font-black mb-6">Discover Our Faculties</h3>
            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium">Future-ready programs designed to equip you with the skills needed to excel.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'School of Technology', desc: 'Master Computer Science, AI, and Data Science with hands-on labs.', icon: '💻', color: 'from-blue-400 to-indigo-600' },
              { title: 'School of Management', desc: 'BBA & MBA programs focused on modern leadership and entrepreneurship.', icon: '📈', color: 'from-indigo-400 to-purple-600' },
              { title: 'School of Design', desc: 'UI/UX, Product Design, and Visual Communication for creative minds.', icon: '🎨', color: 'from-purple-400 to-pink-600' }
            ].map((p) => (
              <div key={p.title} className="group relative p-1 rounded-[2rem] bg-white dark:bg-slate-800 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-3 cursor-pointer overflow-hidden border border-slate-100 dark:border-slate-700">
                <div className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <div className="relative h-full bg-white dark:bg-slate-800 rounded-[1.9rem] p-10 z-10 flex flex-col">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} p-[2px] mb-8 shadow-md group-hover:scale-110 transition-transform duration-500`}>
                    <div className="w-full h-full bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center text-3xl">{p.icon}</div>
                  </div>
                  <h4 className="text-2xl font-black mb-4 text-slate-900 dark:text-white">{p.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400 mb-8 flex-grow leading-relaxed font-medium">{p.desc}</p>
                  <div className="mt-6 flex items-center text-sm font-bold text-blue-600 dark:text-blue-400">
                    Explore Program 
                    <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 ml-3 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                      <svg className="w-4 h-4 transform -translate-x-1 group-hover:translate-x-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS SECTION --- */}
      <section id="testimonials" className="py-32 bg-slate-900 dark:bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-b from-blue-900/40 to-transparent blur-3xl transform skew-x-12 translate-x-32 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-t from-indigo-900/40 to-transparent blur-3xl transform -skew-x-12 -translate-x-32 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="text-center text-blue-400 font-extrabold uppercase tracking-widest mb-4 text-sm">Alumni Voices</h2>
          <h3 className="text-center text-4xl md:text-5xl font-black mb-16">Student Success Stories</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {ALUMNI_TESTIMONIALS.slice(testimonialPage * 2, (testimonialPage * 2) + 2).map((testimonial) => (
              <div key={testimonial.id} className="bg-white/10 p-10 rounded-3xl border border-white/10 backdrop-blur-md hover:bg-white/15 transition-all duration-500 group animate-fade-in-up h-full flex flex-col justify-between">
                <div>
                  <svg className="w-10 h-10 text-blue-400 mb-6 opacity-50 group-hover:opacity-100 transition-opacity" fill="currentColor" viewBox="0 0 32 32"><path d="M10 8c-3.3 0-6 2.7-6 6v10h10V14H8c0-1.1.9-2 2-2h2V8h-2zm18 0c-3.3 0-6 2.7-6 6v10h10V14h-6c0-1.1.9-2 2-2h2V8h-2z"></path></svg>
                  <p className="text-slate-300 text-lg leading-relaxed mb-8 italic">"{testimonial.text}"</p>
                </div>
                <div className="flex items-center mt-auto">
                  <div className={`w-14 h-14 bg-gradient-to-tr ${testimonial.color} rounded-full mr-5 border-2 border-white/20 shadow-lg`}></div>
                  <div>
                    <h5 className="font-bold text-white text-lg">{testimonial.name}</h5>
                    <span className="text-blue-400 font-medium text-sm">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12 space-x-3">
            {[0, 1].map((page) => (
              <button key={page} onClick={() => setTestimonialPage(page)} className={`transition-all duration-300 rounded-full h-3 ${testimonialPage === page ? 'w-10 bg-blue-500' : 'w-3 bg-slate-600 hover:bg-slate-400'}`}></button>
            ))}
          </div>
        </div>
      </section>

      {/* --- APPLICATION FORM --- */}
      <section id="apply" className="py-32 bg-white dark:bg-slate-950">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-center shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Begin Your Journey Today.</h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">Fill out the quick inquiry form to receive your personalized admission packet, campus tour invitation, and scholarship details.</p>
              <ul className="space-y-4">
                <li className="flex items-center text-blue-400 font-medium"><svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Fast-tracked Application Process</li>
                <li className="flex items-center text-blue-400 font-medium"><svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg> Dedicated Admission Counselor</li>
              </ul>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-8 md:p-10 rounded-3xl shadow-xl relative z-10">
              {formStatus === 'success' ? (
                <div className="text-center py-10 animate-fade-in-up">
                  <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6"><svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg></div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Application Received!</h3>
                  <p className="text-slate-600 dark:text-slate-400">Our admissions team will contact you within 24 hours.</p>
                  <button onClick={() => setFormStatus('idle')} className="mt-8 text-blue-600 font-bold hover:underline">Submit another inquiry</button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-5">
                  <input required className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                  <input required type="email" className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                  <input required type="tel" className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                  <select className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-700 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-blue-600 transition-all font-medium text-slate-600 dark:text-slate-300" value={formData.program} onChange={(e) => setFormData({...formData, program: e.target.value})}>
                    <option>School of Technology</option>
                    <option>School of Management</option>
                    <option>School of Design</option>
                  </select>
                  <button type="submit" disabled={formStatus === 'loading'} className="relative w-full inline-flex items-center justify-center p-4 overflow-hidden font-bold text-white bg-blue-600 rounded-xl group hover:shadow-lg hover:shadow-blue-500/40 transition-all duration-300 mt-2">
                    <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-indigo-600 rounded-full group-hover:w-full group-hover:h-56 group-hover:scale-150"></span>
                    <span className="relative flex justify-center items-center w-full">
                      {formStatus === 'loading' ? <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : 'Submit Application'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 pt-24 pb-10 border-t border-slate-900 text-slate-400 font-medium relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-blue-600/10 blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-5">
              <span className="text-4xl font-black text-white mb-6 block tracking-tighter">JGUni.</span>
              <p className="max-w-sm mb-8 leading-relaxed">Empowering the next generation of leaders with world-class education, ethics, and values.</p>
              <div className="mb-8">
                <h4 className="text-white font-bold mb-4">Subscribe to our Newsletter</h4>
                <div className="flex bg-slate-900 rounded-xl border border-slate-800 p-1 focus-within:border-blue-500 transition-colors">
                  <input type="email" placeholder="Enter your email" className="bg-transparent text-white px-4 py-3 w-full outline-none text-sm" />
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">Subscribe</button>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-2 md:col-start-7">
              <h4 className="text-white font-bold mb-6 tracking-wide">Academics</h4>
              <ul className="space-y-4 text-sm">
                {['Programs', 'Admissions', 'Faculty', 'Scholarship'].map(link => (
                  <li key={link}><a href="#" className="hover:text-blue-400 transition-colors flex items-center group"><span className="w-0 group-hover:w-2 h-[1px] bg-blue-400 mr-0 group-hover:mr-2 transition-all"></span> {link}</a></li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h4 className="text-white font-bold mb-6 tracking-wide">Campus</h4>
              <ul className="space-y-4 text-sm">
                {['Student Life', 'Hostels', 'Library', 'Events'].map(link => (
                  <li key={link}><a href="#" className="hover:text-blue-400 transition-colors flex items-center group"><span className="w-0 group-hover:w-2 h-[1px] bg-blue-400 mr-0 group-hover:mr-2 transition-all"></span> {link}</a></li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-white font-bold mb-6 tracking-wide">Connect</h4>
              <ul className="space-y-4 text-sm mb-8">
                <li className="flex items-start"><svg className="w-5 h-5 mr-3 text-blue-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg> Ahmedabad, Gujarat, India</li>
                <li className="flex items-center"><svg className="w-5 h-5 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg> info@jguni.edu</li>
              </ul>
            </div>
          </div>
          
          <div className="w-full border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
             <p>© {new Date().getFullYear()} JG University. All rights reserved.</p>
             <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
               <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
               <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
}