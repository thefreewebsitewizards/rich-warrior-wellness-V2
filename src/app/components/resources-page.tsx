import { ImageWithFallback } from './figma/ImageWithFallback';
import { Download, CheckCircle, Shield, Dumbbell, Apple, Brain, TrendingUp, ArrowRight, Zap } from 'lucide-react';
import { useState } from 'react';

const HERO_IMG = 'https://images.unsplash.com/photo-1731634248648-a6120e3ed483?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmFkbyUyMG1vdW50YWluJTIwZml0bmVzcyUyMG91dGRvb3IlMjB3b3Jrb3V0fGVufDF8fHx8MTc3MjQwMTcyMXww&ixlib=rb-4.1.0&q=80&w=1080';

const pillars = [
  { num: '01', icon: Dumbbell, title: 'Functional Strength', description: 'Build power that translates to real-world movement and independence across every decade of life.' },
  { num: '02', icon: Apple, title: 'Metabolic Nutrition', description: 'Fuel your body for optimal energy, recovery, and longevity with science-backed nutrition strategies.' },
  { num: '03', icon: Shield, title: 'Tactical Awareness', description: 'Develop situational awareness and unshakeable confidence in any environment — trained, not hoped for.' },
  { num: '04', icon: TrendingUp, title: 'Intelligent Recovery', description: 'Master rest, sleep, and recovery strategies for sustainable performance well into your 60s and beyond.' },
  { num: '05', icon: Brain, title: 'Targeted Supplementation', description: 'Strategic support for joints, hormones, and cellular health — without the marketing hype.' },
];

const whyItems = [
  {
    num: '01',
    icon: Dumbbell,
    title: 'Evidence-Based',
    desc: 'Backed by decades of real-world results with thousands of clients. No speculation — just what actually works.',
    accent: '#c17a47',
  },
  {
    num: '02',
    icon: Shield,
    title: 'Comprehensive',
    desc: 'Covers fitness, nutrition, protection, and recovery in one unified warrior system that addresses every gap.',
    accent: '#7a9b8e',
  },
  {
    num: '03',
    icon: CheckCircle,
    title: 'Actionable',
    desc: 'Practical strategies you can implement immediately — designed for real people with real schedules.',
    accent: '#c17a47',
  },
];

export function ResourcesPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        alert('Thank you! Your guide has been sent to your email.');
      }, 500);
    }
  };

  return (
    <div style={{ background: '#0f1923' }}>

      {/* ─── PAGE HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: '420px' }}>
        <ImageWithFallback
          src={HERO_IMG}
          alt="Colorado mountain fitness outdoor workout"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(15,25,35,0.98) 0%, rgba(15,25,35,0.85) 50%, rgba(15,25,35,0.35) 100%)' }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: 'linear-gradient(to top, #0f1923, transparent)' }} />
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: 'linear-gradient(to bottom, transparent, #c17a47, transparent)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center" style={{ minHeight: '420px' }}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10" style={{ background: '#c17a47' }} />
              <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                Free Download
              </span>
            </div>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl text-white leading-none"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              FREE<br />
              <span style={{ color: '#c17a47' }}>RESOURCES.</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-lg" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Practical tools and guides built for modern adults 40–60+ who refuse to slow down. No fluff — just results.
            </p>
          </div>
        </div>
      </section>

      {/* ─── LEAD MAGNET ─────────────────────────────────────────────────── */}
      {/* Full-width 2-col: left = bold guide mockup panel, right = form + pillars */}
      <section style={{ background: '#111b25' }} className="overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left — Guide showcase panel */}
            <div
              className="relative px-8 md:px-14 lg:px-16 py-20 flex flex-col justify-center overflow-hidden"
              style={{ background: '#0f1923', borderRight: '1px solid rgba(255,255,255,0.04)' }}
            >
              {/* Large decorative background text */}
              <div
                className="absolute top-0 right-0 text-9xl font-black leading-none select-none opacity-5"
                style={{ fontFamily: 'Montserrat, sans-serif', color: '#c17a47', lineHeight: 0.8 }}
              >
                FREE
              </div>

              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  Free Guide
                </span>
              </div>

              {/* Guide Card — styled like a book cover */}
              <div
                className="relative p-1 mb-10 max-w-xs"
                style={{
                  background: 'linear-gradient(135deg, #c17a47, #e8a855, #7a9b8e)',
                  borderRadius: '6px',
                  boxShadow: '0 20px 60px rgba(193,122,71,0.4)',
                }}
              >
                <div className="p-8" style={{ background: '#0d151e', borderRadius: '4px' }}>
                  {/* Shield icon */}
                  <div
                    className="w-14 h-14 flex items-center justify-center mb-6"
                    style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '4px' }}
                  >
                    <Shield className="w-7 h-7 text-white" />
                  </div>

                  <div className="text-xs tracking-widest uppercase mb-3" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                    Warrior Wellness Colorado
                  </div>

                  <h3 className="text-xl text-white leading-tight mb-2" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}>
                    THE MODERN WARRIOR'S GUIDE
                  </h3>
                  <p className="text-sm mb-6" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif' }}>
                    to Aging With Excellence
                  </p>

                  <div className="h-px mb-5" style={{ background: 'rgba(193,122,71,0.25)' }} />

                  <p className="text-gray-500 text-xs mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    5 Pillars of Strength &amp; Independence
                  </p>
                  <div className="flex items-center gap-2 text-gray-500 text-xs">
                    <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#c17a47' }} />
                    <span style={{ fontFamily: 'Open Sans, sans-serif' }}>By Rich Clarke &amp; Christina Archuleta</span>
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div className="flex gap-8">
                {[{ v: '5', l: 'Core Pillars' }, { v: 'Free', l: 'No Cost' }, { v: '35+', l: 'Yrs Experience' }].map((s, i) => (
                  <div key={i}>
                    <div className="text-2xl font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>{s.v}</div>
                    <div className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Form + pillars inside */}
            <div className="px-8 md:px-12 lg:px-14 py-20 flex flex-col justify-center">

              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-white leading-none mb-3"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                THE MODERN<br />WARRIOR'S GUIDE<br />
                <span style={{ color: '#c17a47' }}>TO AGING.</span>
              </h2>

              <p className="text-gray-400 leading-relaxed mb-8 max-w-md" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Discover the proven strategies that help modern adults stay strong, capable, and protected as they age — covering everything you need for lifelong vitality.
              </p>

              {/* What's inside — compact pillar tags */}
              <div
                className="p-6 mb-8"
                style={{ background: '#0f1923', borderLeft: '3px solid #c17a47' }}
              >
                <h4 className="text-xs tracking-widest uppercase font-bold mb-4" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                  Inside This Guide:
                </h4>
                <div className="flex flex-col gap-2">
                  {pillars.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <div key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center" style={{ background: 'rgba(193,122,71,0.15)', borderRadius: '2px' }}>
                          <Icon className="w-3.5 h-3.5" style={{ color: '#c17a47' }} />
                        </div>
                        <span className="text-sm text-gray-300" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                          <span className="text-white font-semibold">{p.title}:</span> {p.description.split(' ').slice(0, 7).join(' ')}…
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Download form */}
              {!isSubmitted ? (
                <form onSubmit={handleDownload} className="space-y-4">
                  <label htmlFor="email-resource" className="block text-xs tracking-widest uppercase font-bold" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                    Enter Your Email to Download
                  </label>
                  <input
                    type="email"
                    id="email-resource"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    required
                    className="w-full px-5 py-4 text-white placeholder-gray-600 transition-all"
                    style={{
                      background: '#0f1923',
                      border: '1px solid rgba(193,122,71,0.25)',
                      borderRadius: '3px',
                      fontFamily: 'Open Sans, sans-serif',
                      outline: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    className="w-full py-4 text-white font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                      fontFamily: 'Montserrat, sans-serif',
                      letterSpacing: '0.15em',
                      borderRadius: '3px',
                      boxShadow: '0 8px 30px rgba(193,122,71,0.4)',
                    }}
                  >
                    <Download className="w-5 h-5" />
                    Download Free Guide
                  </button>
                  <p className="text-gray-600 text-xs text-center" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    No spam. Just practical strategies for living powerfully.
                  </p>
                </form>
              ) : (
                <div
                  className="p-8 text-center"
                  style={{ background: '#0f1923', border: '1px solid rgba(193,122,71,0.3)', borderRadius: '3px' }}
                >
                  <CheckCircle className="w-12 h-12 mx-auto mb-4" style={{ color: '#c17a47' }} />
                  <h4 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                    Check Your Email!
                  </h4>
                  <p className="text-gray-400 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    Your guide has been sent to <strong className="text-white">{email}</strong>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5 PILLARS DETAIL ────────────────────────────────────────────── */}
      {/* Full-width section with numbered pillar strips */}
      <section style={{ background: '#0f1923' }} className="overflow-hidden">

        {/* Section header */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  The 5 Pillars
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl text-white leading-none"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                WHAT'S INSIDE<br />
                <span style={{ color: '#c17a47' }}>YOUR GUIDE.</span>
              </h2>
            </div>
            <p className="text-gray-500 max-w-sm text-sm leading-relaxed md:pb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Five battle-tested pillars covering every dimension of warrior wellness for modern adults.
            </p>
          </div>
        </div>

        {/* Pillars grid — 5-col horizontal strip */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="group relative p-8 overflow-hidden"
                style={{
                  borderRight: i < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                  background: i % 2 === 0 ? '#111b25' : '#0f1923',
                }}
              >
                {/* Large decorative number */}
                <div
                  className="text-8xl font-black leading-none mb-3 select-none"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(193,122,71,0.1)', lineHeight: 1 }}
                >
                  {pillar.num}
                </div>

                {/* Icon */}
                <div
                  className="w-11 h-11 flex items-center justify-center mb-4"
                  style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '3px' }}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>

                {/* Title */}
                <h4
                  className="text-white font-bold text-base mb-3 leading-snug"
                  style={{ fontFamily: 'Montserrat, sans-serif' }}
                >
                  {pillar.title}
                </h4>

                {/* Desc */}
                <p className="text-gray-500 text-xs leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {pillar.description}
                </p>

                {/* Hover bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(to right, #c17a47, #e8a855)' }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── WHY THIS GUIDE ──────────────────────────────────────────────── */}
      {/* 3-column numbered cards — gym-style versions of the old centered icon cards */}
      <section style={{ background: '#111b25' }} className="overflow-hidden">
        <div className="h-1 w-full" style={{ background: 'linear-gradient(to right, #c17a47, #e8a855, #7a9b8e)' }} />

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-14">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10" style={{ background: '#c17a47' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
              Why It Matters
            </span>
          </div>
          <h2
            className="text-4xl md:text-5xl text-white leading-none mb-16"
            style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
          >
            WHY THIS GUIDE<br /><span style={{ color: '#c17a47' }}>IS DIFFERENT.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {whyItems.map((item, i) => {
            const Icon = item.icon;
            const accentRgb = item.accent === '#c17a47' ? '193,122,71' : '122,155,142';
            return (
              <div
                key={i}
                className="group relative p-10 overflow-hidden"
                style={{
                  borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  background: i === 1 ? '#0d151e' : '#111b25',
                }}
              >
                {/* Decorative number */}
                <div
                  className="text-9xl font-black leading-none mb-3 select-none"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: `rgba(${accentRgb},0.08)`, lineHeight: 1 }}
                >
                  {item.num}
                </div>

                {/* Icon */}
                <div
                  className="w-14 h-14 flex items-center justify-center mb-6"
                  style={{ background: `linear-gradient(135deg, ${item.accent}, ${item.accent}cc)`, borderRadius: '3px' }}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                <h3
                  className="text-white text-2xl font-bold mb-4 leading-tight"
                  style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '-0.01em' }}
                >
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {item.desc}
                </p>

                {/* Hover accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(to right, ${item.accent}, ${item.accent}cc)` }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── FINAL CTA ────────────────────────────────────────────────────── */}
      {/* Asymmetric bold split matching home page CTA pattern */}
      <section className="relative overflow-hidden" style={{ background: '#0f1923' }}>
        <div className="h-1 w-full" style={{ background: 'linear-gradient(to right, #c17a47, #e8a855, #c17a47)' }} />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left: Bold CTA text + button */}
            <div className="px-8 md:px-14 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  Take the Next Step
                </span>
              </div>

              <h2
                className="text-4xl md:text-5xl lg:text-6xl text-white leading-none mb-8"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
              >
                READY TO<br />
                TAKE THE<br />
                <span style={{ color: '#c17a47' }}>NEXT STEP?</span>
              </h2>

              <p className="text-gray-400 text-base leading-relaxed mb-10 max-w-md" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Schedule your free Warrior Readiness Assessment and discover your personalized path forward with Rich &amp; Christina.
              </p>

              <div>
                <button
                  className="inline-flex items-center gap-3 px-10 py-5 text-white font-bold text-sm tracking-widest uppercase transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                    fontFamily: 'Montserrat, sans-serif',
                    letterSpacing: '0.15em',
                    borderRadius: '3px',
                    boxShadow: '0 10px 40px rgba(193,122,71,0.5)',
                  }}
                >
                  Schedule Free Assessment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Decorative large typographic element */}
            <div
              className="relative hidden lg:flex items-center justify-center overflow-hidden"
              style={{ background: '#111b25', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
            >
              {/* Diagonal stripe background */}
              <div
                className="absolute inset-0 opacity-5"
                style={{ backgroundImage: 'repeating-linear-gradient(45deg, #c17a47 0, #c17a47 2px, transparent 0, transparent 24px)' }}
              />

              <div className="relative z-10 text-center px-10">
                <div
                  className="font-black leading-none select-none"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    fontSize: '9rem',
                    color: 'rgba(193,122,71,0.1)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.05em',
                  }}
                >
                  FREE<br />
                  <span style={{ fontSize: '6rem' }}>GUIDE</span>
                </div>
                <div
                  className="mt-6 text-xs tracking-widest uppercase"
                  style={{ color: 'rgba(193,122,71,0.4)', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.4em' }}
                >
                  Warrior Wellness Colorado
                </div>
              </div>

              {/* Bottom stats strip */}
              <div
                className="absolute bottom-0 left-0 right-0 p-8 flex gap-8 justify-center"
                style={{ background: 'rgba(193,122,71,0.08)', borderTop: '1px solid rgba(193,122,71,0.15)' }}
              >
                {[{ v: '5', l: 'Pillars' }, { v: '100%', l: 'Free' }, { v: '35+', l: 'Years Expertise' }].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-black text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>{s.v}</div>
                    <div className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
