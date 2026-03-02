import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield, Dumbbell, Apple, Zap, ArrowRight, Star, CheckCircle } from 'lucide-react';
import logoImage from '../../assets/6881a304c583d6bd0e57197fc5b18d22f7a87fba.png';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HERO_IMG = '/Christina-Archuleta.JPG';
const PROGRAM1_IMG = '/Functional-strength-image.jpg';
const PROGRAM2_IMG = '/Self-Defense-image.jpg';
const PROGRAM3_IMG = 'https://images.unsplash.com/photo-1720983197848-39f51a5e4544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXRyaXRpb24lMjBoZWFsdGh5JTIwbWVhbCUyMHByZXAlMjBhdGhsZXRlfGVufDF8fHx8MTc3MjQwMTcyMXww&ixlib=rb-4.1.0&q=80&w=1080';
const PROGRAM4_IMG = 'https://images.unsplash.com/photo-1748484531687-5faebc4a1965?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBneW0lMjBwdW5jaGluZyUyMGJhZyUyMHRyYWluaW5nJTIwZGFya3xlbnwxfHx8fDE3NzI0MDE3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080';
const WHY_IMG = '/why-choose-us.jpg';

const stats = [
  { value: '35+', label: 'Years Experience' },
  { value: '1,000+', label: 'Clients Transformed' },
  { value: 'Level 4', label: 'Krav Maga Certified' },
  { value: '4', label: 'Elite Disciplines' },
];

const programs = [
  {
    icon: Dumbbell,
    title: 'Functional Strength',
    tag: 'FITNESS',
    description: 'Build real-world power and mobility. Strength training tailored for the maturing body.',
    image: PROGRAM1_IMG,
  },
  {
    icon: Shield,
    title: 'Self-Defense & Krav Maga',
    tag: 'PROTECTION',
    description: 'Level 4 Krav Maga and F.A.S.T. Defense techniques. Confidence through capability.',
    image: PROGRAM2_IMG,
  },
  {
    icon: Apple,
    title: 'Metabolic Nutrition',
    tag: 'NUTRITION',
    description: 'Science-backed fueling strategies to optimize metabolism and support longevity.',
    image: PROGRAM3_IMG,
  },
  {
    icon: Zap,
    title: 'Rock Steady Boxing',
    tag: 'BOXING',
    description: 'High-energy boxing program for strength, coordination, and mental sharpness.',
    image: PROGRAM4_IMG,
  },
];

const pillars = [
  {
    num: '01',
    icon: Dumbbell,
    title: 'Age-Optimized Training',
    desc: 'Every program is specifically designed for adults 40–60+ with science-backed protocols for maturing bodies.',
  },
  {
    num: '02',
    icon: Shield,
    title: 'Dual Expert Leadership',
    desc: 'Benefit from both a 35-year fitness veteran and a Level 4 Krav Maga instructor in one unified program.',
  },
  {
    num: '03',
    icon: Apple,
    title: 'Holistic 4-Pillar System',
    desc: 'Strength, nutrition, self-defense, and mindset working together — not isolated services.',
  },
  {
    num: '04',
    icon: CheckCircle,
    title: 'Colorado-Born & Bred',
    desc: 'Rooted in the resilience and spirit of Colorado, training you to thrive in any terrain of life.',
  },
];

const testimonials = [
  {
    name: 'Michael T.',
    age: '58',
    text: 'Rich completely changed how I think about training. At 58, I\'m stronger than I was at 40. This is not a gym — it\'s a transformation center.',
    stars: 5,
  },
  {
    name: 'Sandra K.',
    age: '52',
    text: 'Christina\'s Krav Maga training gave me confidence I never thought I\'d have. I walk into every situation knowing I can handle myself.',
    stars: 5,
  },
  {
    name: 'David R.',
    age: '61',
    text: 'The combined approach to fitness, nutrition, and self-defense is unlike anything else in Colorado. My quality of life has transformed.',
    stars: 5,
  },
];

const disciplines = ['Functional Strength', 'Krav Maga', 'Metabolic Nutrition', 'Rock Steady Boxing', 'Self-Defense', 'F.A.S.T. Defense', 'NSCA-CSCS Certified', 'Age-Optimized Training'];

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen" style={{ background: '#0f1923' }}>

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Full-bleed background image — right half */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={HERO_IMG}
            alt="Christina Archuleta — Warrior Wellness Colorado"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* Left dark panel covering ~55% */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, rgba(15,25,35,0.98) 0%, rgba(15,25,35,0.95) 45%, rgba(15,25,35,0.6) 65%, rgba(15,25,35,0.15) 100%)',
            }}
          />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: 'linear-gradient(to top, #0f1923, transparent)' }} />
        </div>

        {/* Orange left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: 'linear-gradient(to bottom, transparent, #c17a47, transparent)' }} />

        {/* Content — left aligned */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-32">
          <div className="max-w-2xl">

            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10" style={{ background: '#c17a47' }} />
              <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                Self Defense · Fitness · Nutrition
              </span>
            </div>

            {/* Main headline */}
            <h1
              className="text-6xl md:text-7xl lg:text-8xl leading-none mb-8"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              <span className="block text-white">FORGE</span>
              <span className="block text-white">YOUR</span>
              <span className="block" style={{ color: '#c17a47' }}>WARRIOR</span>
              <span className="block text-white">SELF</span>
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-lg" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Colorado's premier holistic fitness and personal protection studio for modern adults <strong className="text-white">40–60+</strong> who refuse to slow down.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-3 px-10 py-4 text-white text-sm tracking-widest uppercase font-bold transition-all hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                  fontFamily: 'Montserrat, sans-serif',
                  letterSpacing: '0.15em',
                  borderRadius: '3px',
                  boxShadow: '0 8px 30px rgba(193, 122, 71, 0.5)',
                }}
              >
                Start Your Assessment
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-3 px-10 py-4 text-sm tracking-widest uppercase font-bold transition-all text-white"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  letterSpacing: '0.15em',
                  borderRadius: '3px',
                  border: '1px solid rgba(193,122,71,0.5)',
                  background: 'rgba(193,122,71,0.08)',
                }}
              >
                View Programs
              </button>
            </div>
          </div>
        </div>

        {/* Bottom discipline ticker */}
        <div
          className="absolute bottom-0 left-0 right-0 py-3 overflow-hidden"
          style={{ background: 'rgba(193,122,71,0.12)', borderTop: '1px solid rgba(193,122,71,0.25)' }}
        >
          <div className="flex gap-10 whitespace-nowrap" style={{ animation: 'none' }}>
            {[...disciplines, ...disciplines].map((d, i) => (
              <span
                key={i}
                className="text-xs tracking-widest uppercase flex-shrink-0"
                style={{ fontFamily: 'Montserrat, sans-serif', color: '#c17a47', letterSpacing: '0.2em' }}
              >
                {d}
                <span className="ml-10 opacity-40">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────────── */}
      <section style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)' }}>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={i}
                className="text-white py-10 px-6 text-center relative"
                style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.2)' : 'none' }}
              >
                <div
                  className="text-4xl md:text-5xl lg:text-6xl mb-2 leading-none"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-xs tracking-widest uppercase opacity-80"
                  style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MISSION ──────────────────────────────────────────────────── */}
      {/* Bold 2-column split: left = powerful statement, right = founder credential block */}
      <section style={{ background: '#111b25' }} className="overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left: Mission statement */}
            <div className="px-8 md:px-14 py-20 lg:py-28 relative">
              {/* Vertical orange accent */}
              <div className="absolute left-0 top-8 bottom-8 w-1" style={{ background: 'linear-gradient(to bottom, transparent, #c17a47, transparent)' }} />

              <div className="flex items-center gap-3 mb-8 ml-4">
                <span
                  className="text-xs tracking-widest uppercase"
                  style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}
                >
                  Our Mission
                </span>
              </div>

              <h2
                className="text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-8 ml-4"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                WE DON'T TRAIN YOU<br />
                TO LOOK GOOD.<br />
                <span style={{ color: '#c17a47' }}>WE TRAIN YOU TO<br />LIVE POWERFULLY.</span>
              </h2>

              <p className="text-gray-400 text-base leading-relaxed ml-4 max-w-md" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Founded by 35-year fitness veteran <span className="text-white font-semibold">Rich Clarke</span> (NSCA-CSCS, NASM) and Krav Maga Level 4 Instructor <span className="text-white font-semibold">Christina Archuleta</span>, Warrior Wellness Colorado offers a four-pillar approach to aging with excellence.
              </p>
            </div>

            {/* Right: Credential/stats block */}
            <div
              className="flex flex-col justify-center px-8 md:px-14 py-20 lg:py-28"
              style={{ background: '#0f1923', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
            >
              {/* Large decorative quote mark */}
              <div
                className="text-9xl leading-none mb-4 select-none"
                style={{ fontFamily: 'Georgia, serif', color: 'rgba(193,122,71,0.12)', lineHeight: 1 }}
              >
                "
              </div>

              <blockquote
                className="text-xl md:text-2xl text-white leading-snug mb-8 font-bold"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
              >
                Strength isn't something you lose with age — it's something you have to <span style={{ color: '#c17a47' }}>fight for</span>.
              </blockquote>

              {/* Founder credentials */}
              <div className="flex flex-col gap-4">
                {[
                  { name: 'Rich Clarke', creds: 'NSCA-CSCS · NASM · 35 Years Experience' },
                  { name: 'Christina Archuleta', creds: 'Krav Maga Level 4 · F.A.S.T. Defense Certified' },
                ].map((f, i) => (
                  <div key={i} className="flex items-center gap-4 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                    <div
                      className="flex-shrink-0 w-10 h-10 flex items-center justify-center text-white font-black text-sm"
                      style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '2px', fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {f.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{f.name}</div>
                      <div className="text-gray-500 text-xs mt-0.5" style={{ fontFamily: 'Open Sans, sans-serif' }}>{f.creds}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROGRAMS STRIPS ──────────────────────────────────────────── */}
      <section style={{ background: '#0f1923' }} className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-16" style={{ background: '#c17a47' }} />
              <span className="text-xs tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em', color: '#c17a47' }}>
                Training Programs
              </span>
              <div className="h-px w-16" style={{ background: '#c17a47' }} />
            </div>
            <h2
              className="text-4xl md:text-6xl text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
            >
              TRAIN WITH <span style={{ color: '#c17a47' }}>PURPOSE</span>
            </h2>
          </div>

          {/* Program strips */}
          <div className="flex flex-col gap-0">
            {programs.map((program, index) => {
              const Icon = program.icon;
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className="group relative flex flex-col md:flex-row overflow-hidden cursor-pointer"
                  style={{ minHeight: '340px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
                  onClick={() => onNavigate('services')}
                >
                  {/* Image panel */}
                  <div
                    className={`relative w-full md:w-1/2 overflow-hidden ${isEven ? 'md:order-1' : 'md:order-2'}`}
                    style={{ minHeight: '280px' }}
                  >
                    <ImageWithFallback
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 absolute inset-0"
                    />
                    {/* Diagonal slash overlay */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: isEven
                          ? 'linear-gradient(to right, rgba(15,25,35,0) 55%, rgba(15,25,35,0.97) 100%)'
                          : 'linear-gradient(to left, rgba(15,25,35,0) 55%, rgba(15,25,35,0.97) 100%)',
                      }}
                    />
                    {/* Top dark fade */}
                    <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(15,25,35,0.4) 0%, transparent 40%)' }} />

                    {/* Program number */}
                    <div
                      className="absolute top-4 left-4 text-7xl font-black leading-none select-none"
                      style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(193,122,71,0.25)', zIndex: 2 }}
                    >
                      0{index + 1}
                    </div>
                  </div>

                  {/* Content panel */}
                  <div
                    className={`relative flex flex-col justify-center w-full md:w-1/2 px-8 md:px-14 py-10 ${isEven ? 'md:order-2' : 'md:order-1'}`}
                    style={{ background: '#111b25', zIndex: 1 }}
                  >
                    {/* Accent top bar */}
                    <div className="mb-6 flex items-center gap-4">
                      <div className="h-1 w-10" style={{ background: '#c17a47' }} />
                      <span
                        className="text-xs tracking-widest uppercase px-3 py-1"
                        style={{
                          fontFamily: 'Montserrat, sans-serif',
                          letterSpacing: '0.2em',
                          background: 'rgba(193,122,71,0.15)',
                          color: '#c17a47',
                          border: '1px solid rgba(193,122,71,0.3)',
                          borderRadius: '2px',
                        }}
                      >
                        {program.tag}
                      </span>
                    </div>

                    {/* Icon + Title */}
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="flex-shrink-0 w-12 h-12 flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '4px' }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <h3
                        className="text-2xl md:text-3xl text-white leading-tight"
                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, letterSpacing: '-0.01em' }}
                      >
                        {program.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p
                      className="text-gray-400 leading-relaxed mb-8"
                      style={{ fontFamily: 'Open Sans, sans-serif', fontSize: '0.95rem', maxWidth: '360px' }}
                    >
                      {program.description}
                    </p>

                    {/* CTA */}
                    <div>
                      <button
                        className="group/btn flex items-center gap-3 px-6 py-3 text-sm tracking-widest uppercase font-bold text-white transition-all duration-300 hover:gap-5"
                        style={{
                          fontFamily: 'Montserrat, sans-serif',
                          letterSpacing: '0.15em',
                          background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                          borderRadius: '3px',
                          boxShadow: '0 4px 20px rgba(193,122,71,0.3)',
                        }}
                      >
                        Explore Program
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-16">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-3 px-12 py-5 text-sm tracking-widest uppercase font-bold text-white transition-all hover:scale-105"
              style={{
                fontFamily: 'Montserrat, sans-serif',
                letterSpacing: '0.15em',
                background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                borderRadius: '4px',
                boxShadow: '0 8px 30px rgba(193,122,71,0.4)',
              }}
            >
              View All Programs
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── WHY WARRIOR WELLNESS — NUMBERED PILLARS ──────────────────── */}
      {/* Full-width image banner + 2×2 numbered pillar grid below */}
      <section style={{ background: '#0f1923' }} className="overflow-hidden">

        {/* Full-width banner image with overlay text */}
        <div className="relative h-64 md:h-80 overflow-hidden">
          <ImageWithFallback
            src={WHY_IMG}
            alt="Colorado mountain fitness outdoor workout"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(15,25,35,0.92) 0%, rgba(15,25,35,0.65) 100%)' }} />
          {/* Orange left border */}
          <div className="absolute left-0 top-0 bottom-0 w-2" style={{ background: '#c17a47' }} />

          <div className="absolute inset-0 flex items-center px-8 md:px-16 lg:px-20">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  Why Choose Us
                </span>
              </div>
              <h2
                className="text-3xl md:text-5xl lg:text-6xl text-white"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                BUILT FOR THE<br />
                <span style={{ color: '#c17a47' }}>MODERN WARRIOR</span>
              </h2>
            </div>
          </div>
        </div>

        {/* 2×2 numbered pillars grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={i}
                className="group relative p-8 lg:p-10 overflow-hidden"
                style={{
                  background: i % 2 === 0 ? '#111b25' : '#0f1923',
                  borderRight: '1px solid rgba(255,255,255,0.05)',
                  borderBottom: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                {/* Large decorative number */}
                <div
                  className="text-8xl font-black leading-none mb-4 select-none"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    color: 'rgba(193,122,71,0.12)',
                    lineHeight: 1,
                  }}
                >
                  {pillar.num}
                </div>

                {/* Icon */}
                <div
                  className="w-12 h-12 flex items-center justify-center mb-4"
                  style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '3px' }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Title */}
                <h4
                  className="text-white text-lg font-bold mb-3"
                  style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '-0.01em' }}
                >
                  {pillar.title}
                </h4>

                {/* Desc */}
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {pillar.desc}
                </p>

                {/* Hover bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 transition-all duration-300 opacity-0 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(to right, #c17a47, #e8a855)' }}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────── */}
      {/* Featured large quote + 2 side cards */}
      <section style={{ background: '#111b25' }} className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section header */}
          <div className="flex items-center gap-4 mb-14">
            <div className="h-px w-16" style={{ background: '#c17a47' }} />
            <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
              Warrior Stories
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">

            {/* Featured large testimonial (first one) */}
            <div
              className="lg:col-span-2 p-10 md:p-14 relative flex flex-col justify-between"
              style={{ background: '#0f1923', borderRight: '1px solid rgba(255,255,255,0.06)' }}
            >
              {/* REAL RESULTS heading */}
              <div>
                <h2
                  className="text-4xl md:text-6xl lg:text-7xl text-white mb-10 leading-none"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
                >
                  REAL<br /><span style={{ color: '#c17a47' }}>RESULTS.</span>
                </h2>

                {/* Large decorative quote */}
                <div
                  className="text-8xl leading-none mb-4 select-none"
                  style={{ color: 'rgba(193,122,71,0.2)', fontFamily: 'Georgia, serif', lineHeight: 0.8 }}
                >
                  "
                </div>

                <p
                  className="text-white text-xl md:text-2xl leading-relaxed mb-8 font-medium"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  {testimonials[0].text}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-5 pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-lg flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', fontFamily: 'Montserrat, sans-serif' }}
                >
                  {testimonials[0].name.charAt(0)}
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(testimonials[0].stars)].map((_, si) => (
                      <Star key={si} className="w-4 h-4 fill-current text-cta" />
                    ))}
                  </div>
                  <p className="text-white font-bold" style={{ fontFamily: 'Montserrat, sans-serif' }}>{testimonials[0].name}</p>
                  <p className="text-gray-500 text-xs">Age {testimonials[0].age} · Warrior Member</p>
                </div>
              </div>
            </div>

            {/* Two stacked side testimonials */}
            <div className="flex flex-col">
              {testimonials.slice(1).map((t, i) => (
                <div
                  key={i}
                  className="flex-1 p-8 relative flex flex-col justify-between"
                  style={{
                    background: i === 0 ? '#111b25' : '#0d151e',
                    borderBottom: i === 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  }}
                >
                  <div>
                    {/* Orange accent line */}
                    <div className="h-0.5 w-8 mb-6" style={{ background: '#c17a47' }} />

                    <p className="text-gray-300 text-sm leading-relaxed mb-6" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      "{t.text}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', fontFamily: 'Montserrat, sans-serif' }}
                    >
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex gap-0.5 mb-1">
                        {[...Array(t.stars)].map((_, si) => (
                          <Star key={si} className="w-3 h-3 fill-current text-cta" />
                        ))}
                      </div>
                      <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>{t.name}</p>
                      <p className="text-gray-500 text-xs">Age {t.age} · Warrior Member</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─── FINAL CTA ────────────────────────────────────────────────── */}
      {/* Asymmetric split: left = bold headline + CTA, right = large decorative element */}
      <section className="relative overflow-hidden" style={{ background: '#0f1923' }}>

        {/* Full-width orange top border */}
        <div className="h-1 w-full" style={{ background: 'linear-gradient(to right, #c17a47, #e8a855, #c17a47)' }} />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left: CTA content */}
            <div className="px-8 md:px-14 lg:px-20 py-20 lg:py-28 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  Take the First Step
                </span>
              </div>

              <h2
                className="text-4xl md:text-5xl lg:text-6xl text-white leading-none mb-8"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
              >
                YOUR<br />
                TRANSFORMATION<br />
                <span style={{ color: '#c17a47' }}>STARTS TODAY.</span>
              </h2>

              <p className="text-gray-400 text-base leading-relaxed mb-10 max-w-md" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Take the Warrior Readiness Assessment and let Rich & Christina build your personalized plan. No fluff. No gimmicks. Just results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 text-white font-bold text-sm tracking-widest uppercase transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                    fontFamily: 'Montserrat, sans-serif',
                    letterSpacing: '0.15em',
                    borderRadius: '3px',
                    boxShadow: '0 10px 40px rgba(193, 122, 71, 0.5)',
                  }}
                >
                  Get Free Assessment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Trust line */}
              <div
                className="flex items-center gap-3 mt-8 pt-8"
                style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}
              >
                <img src={logoImage} alt="Logo" className="h-10 w-10 object-contain rounded-full" />
                <span className="text-gray-500 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  Warrior Wellness Colorado — Serving the 40–60+ community since 1990
                </span>
              </div>
            </div>

            {/* Right: Decorative large typographic element */}
            <div
              className="relative hidden lg:flex items-center justify-center overflow-hidden"
              style={{ background: '#111b25', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
            >
              {/* Diagonal orange stripe background */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage: 'repeating-linear-gradient(45deg, #c17a47 0, #c17a47 2px, transparent 0, transparent 24px)',
                }}
              />

              {/* Large decorative word */}
              <div className="relative z-10 text-center px-10">
                <div
                  className="text-[10rem] font-black leading-none select-none"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    color: 'rgba(193,122,71,0.1)',
                    lineHeight: 0.9,
                    letterSpacing: '-0.05em',
                  }}
                >
                  WAR<br />RIOR
                </div>
                <div
                  className="mt-6 text-sm tracking-widest uppercase"
                  style={{ color: 'rgba(193,122,71,0.4)', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.4em' }}
                >
                  Warrior Wellness Colorado
                </div>
              </div>

              {/* Stats strip on right side */}
              <div className="absolute bottom-0 left-0 right-0 p-8 flex gap-8 justify-center" style={{ background: 'rgba(193,122,71,0.08)', borderTop: '1px solid rgba(193,122,71,0.15)' }}>
                {[{ v: '35+', l: 'Years' }, { v: '1K+', l: 'Transformed' }, { v: '4', l: 'Disciplines' }].map((s, i) => (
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
