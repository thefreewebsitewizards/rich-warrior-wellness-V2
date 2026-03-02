import { ImageWithFallback } from './figma/ImageWithFallback';
import { Shield, Pill, Target, Users, Lightbulb, TrendingUp, Dumbbell, Apple, ArrowRight, Zap, CheckCircle } from 'lucide-react';

const DEFENSE_IMG = '/Personal-protection-program-page-image.jpg';
const SUPP_IMG = 'https://images.unsplash.com/photo-1710746904729-f3ad9f682bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBlcXVpcG1lbnQlMjB3ZWlnaHRzJTIwZHVtYmJlbGxzJTIwbW9kZXJufGVufDF8fHx8MTc3MjQwMTcyNXww&ixlib=rb-4.1.0&q=80&w=1080';
const HERO_IMG = 'https://images.unsplash.com/photo-1700784795176-7ff886439d79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlbnNlJTIwZ3ltJTIwdHJhaW5pbmclMjBkYXJrJTIwZHJhbWF0aWMlMjBsaWdodGluZ3xlbnwxfHx8fDE3NzI0MDE3MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080';
const STRENGTH_IMG = '/Functional-Strength-program-page-image.jpg';
const NUTRITION_IMG = 'https://images.unsplash.com/photo-1720983197848-39f51a5e4544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxudXRyaXRpb24lMjBoZWFsdGh5JTIwbWVhbCUyMHByZXAlMjBhdGhsZXRlfGVufDF8fHx8MTc3MjQwMTcyMXww&ixlib=rb-4.1.0&q=80&w=1080';
const BOXING_IMG = 'https://images.unsplash.com/photo-1748484531687-5faebc4a1965?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3hpbmclMjBneW0lMjBwdW5jaGluZyUyMGJhZyUyMHRyYWluaW5nJTIwZGFya3xlbnwxfHx8fDE3NzI0MDE3MjV8MA&ixlib=rb-4.1.0&q=80&w=1080';

// All 4 programs with their full detail sets
const programs = [
  {
    num: '01',
    icon: Dumbbell,
    tag: 'FITNESS',
    title: 'Functional\nStrength',
    subtitle: 'Build Real Power. Move for Life.',
    accent: '#c17a47',
    image: STRENGTH_IMG,
    imagePosition: 'top' as const,
    desc: 'Age-optimized strength and mobility training that builds real-world power — not just aesthetics. Every session is engineered for adults 40–60+ who want to move better, lift heavier, and live stronger.',
    features: [
      { icon: Target, label: 'Age-Optimized Programming', detail: 'Science-backed protocols designed for maturing bodies and peak longevity.' },
      { icon: TrendingUp, label: 'Functional Movement Focus', detail: 'Movements that carry over into daily life — not just gym performance.' },
      { icon: Users, label: 'Progressive Overload System', detail: 'Systematic strength building that respects recovery and adapts over time.' },
    ],
    led: 'Rich Clarke — NSCA-CSCS · NASM',
  },
  {
    num: '02',
    icon: Shield,
    tag: 'PROTECTION',
    title: 'Personal\nProtection',
    subtitle: 'Confidence Through Capability.',
    accent: '#7a9b8e',
    image: DEFENSE_IMG,
    desc: 'Gain the peace of mind that comes from knowing you can protect yourself. Practical Krav Maga and F.A.S.T. Defense techniques built around situational awareness, not sport competition.',
    features: [
      { icon: Target, label: 'Situational Awareness', detail: 'Learn to read environments, recognize threats, and make smart decisions before conflict arises.' },
      { icon: Shield, label: 'Functional Self-Defense', detail: 'Master practical Krav Maga and F.A.S.T. Defense techniques for real-world scenarios.' },
      { icon: Users, label: 'Empowerment for All Ages', detail: 'Training tailored for adults of all fitness levels with special focus on maturing bodies.' },
    ],
    led: 'Christina Archuleta — Krav Maga Level 4 · 2nd Degree Black Belt',
  },
  {
    num: '03',
    icon: Apple,
    tag: 'NUTRITION',
    title: 'Metabolic\nNutrition',
    subtitle: 'Fuel the Warrior Within.',
    accent: '#c17a47',
    image: NUTRITION_IMG,
    desc: 'Science-backed fueling strategies that optimize your metabolism, support recovery, and sustain energy across the demands of daily life. Tailored to your biology — not generic diet plans.',
    features: [
      { icon: TrendingUp, label: 'Metabolic Optimization', detail: 'Strategies to support healthy hormone balance, energy production, and body composition.' },
      { icon: Target, label: 'Anti-Inflammatory Protocols', detail: 'Food-first approach to reducing inflammation and accelerating recovery.' },
      { icon: Lightbulb, label: 'Sustainable Planning', detail: 'Real-food nutrition plans you can maintain for the long haul — no crash diets.' },
    ],
    led: 'Rich Clarke — NESTA Fitness Nutrition Specialist',
  },
  {
    num: '04',
    icon: Zap,
    tag: 'BOXING',
    title: 'Rock Steady\nBoxing',
    subtitle: 'Strength. Speed. Mental Sharpness.',
    accent: '#c17a47',
    image: BOXING_IMG,
    desc: 'High-energy boxing program engineered for coordination, cardiovascular power, and cognitive sharpness. Born from Parkinson disease therapy — now a cornerstone program for full-body conditioning and mental sharpness.',
    features: [
      { icon: Zap, label: 'Full-Body Conditioning', detail: 'Multi-system workout that fires up strength, speed, agility, and endurance simultaneously.' },
      { icon: Target, label: 'Neurological Benefits', detail: 'Boxing-specific movements that sharpen reaction time, coordination, and cognitive function.' },
      { icon: TrendingUp, label: 'Community & Accountability', detail: 'High-energy group sessions that keep you motivated, challenged, and connected.' },
    ],
    led: 'Christina Archuleta — Certified Rock Steady Boxing Coach',
  },
];

// Expert responsibility breakdown
const experts = [
  {
    name: 'Rich Clarke',
    role: 'Fitness Director',
    accent: '#c17a47',
    programs: ['Functional Strength Training', 'Metabolic Nutrition Strategy', 'Longevity & Performance Optimization', 'Supplement Guidance'],
  },
  {
    name: 'Christina Archuleta',
    role: 'Protection Specialist',
    accent: '#7a9b8e',
    programs: ['Personal Protection Training', 'Functional Mobility Work', 'Rock Steady Boxing Programs', 'Situational Awareness Training'],
  },
];

export function ServicesPage() {
  return (
    <div style={{ background: '#0f1923' }}>

      {/* ─── PAGE HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: '420px' }}>
        <ImageWithFallback
          src={HERO_IMG}
          alt="Intense gym training dramatic lighting"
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
                What We Offer
              </span>
            </div>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl text-white leading-none"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              OUR<br />
              <span style={{ color: '#c17a47' }}>PROGRAMS.</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-lg" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Four elite disciplines. One integrated system. Built for adults 40–60+ who train with purpose.
            </p>

            {/* Quick-nav program tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {programs.map((p) => (
                <span
                  key={p.num}
                  className="text-xs tracking-widest uppercase px-4 py-2"
                  style={{
                    fontFamily: 'Montserrat, sans-serif',
                    letterSpacing: '0.2em',
                    background: 'rgba(193,122,71,0.1)',
                    color: '#c17a47',
                    border: '1px solid rgba(193,122,71,0.25)',
                    borderRadius: '2px',
                  }}
                >
                  {p.num} · {p.tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── PROGRAM STRIPS ──────────────────────────────────────────────── */}
      {/* Each program is a full-width horizontal strip alternating image side */}
      <section style={{ background: '#0f1923' }}>
        {programs.map((prog, index) => {
          const Icon = prog.icon;
          const isEven = index % 2 === 0;
          const accentRgb = prog.accent === '#c17a47' ? '193,122,71' : '122,155,142';

          return (
            <div
              key={prog.num}
              className="flex flex-col lg:flex-row overflow-hidden"
              style={{ minHeight: '520px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
            >
              {/* Image panel */}
              <div
                className={`relative w-full lg:w-1/2 overflow-hidden ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
                style={{ minHeight: '360px' }}
              >
                <ImageWithFallback
                  src={prog.image}
                  alt={prog.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ objectPosition: (prog as any).imagePosition ?? 'center' }}
                />
                {/* Side fade toward content */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: isEven
                      ? 'linear-gradient(to right, rgba(15,25,35,0) 45%, rgba(15,25,35,0.98) 100%)'
                      : 'linear-gradient(to left, rgba(15,25,35,0) 45%, rgba(15,25,35,0.98) 100%)',
                  }}
                />
                {/* Top fade */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(15,25,35,0.5) 0%, transparent 35%)' }} />

                {/* Giant program number watermark */}
                <div
                  className="absolute top-4 left-4 text-9xl font-black leading-none select-none"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: `rgba(${accentRgb},0.18)`, zIndex: 2, lineHeight: 1 }}
                >
                  {prog.num}
                </div>

                {/* Tag badge */}
                <div className="absolute top-4 right-4 z-10">
                  <span
                    className="text-xs tracking-widest uppercase px-3 py-1.5 font-bold"
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      letterSpacing: '0.2em',
                      background: prog.accent,
                      color: 'white',
                      borderRadius: '2px',
                    }}
                  >
                    {prog.tag}
                  </span>
                </div>
              </div>

              {/* Content panel */}
              <div
                className={`relative w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-12 lg:px-14 py-14 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                style={{ background: '#111b25' }}
              >
                {/* Eyebrow */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-1 w-8" style={{ background: prog.accent }} />
                  <span
                    className="text-xs tracking-widest uppercase px-3 py-1"
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      letterSpacing: '0.2em',
                      color: prog.accent,
                      border: `1px solid rgba(${accentRgb},0.35)`,
                      background: `rgba(${accentRgb},0.08)`,
                      borderRadius: '2px',
                    }}
                  >
                    Program {prog.num}
                  </span>
                </div>

                {/* Icon + Title */}
                <div className="flex items-start gap-4 mb-3">
                  <div
                    className="flex-shrink-0 w-14 h-14 flex items-center justify-center mt-1"
                    style={{ background: `linear-gradient(135deg, ${prog.accent}, ${prog.accent}cc)`, borderRadius: '4px' }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h2
                    className="text-3xl md:text-4xl text-white leading-tight"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em', whiteSpace: 'pre-line' }}
                  >
                    {prog.title}
                  </h2>
                </div>

                <p
                  className="text-sm tracking-widest uppercase mb-6"
                  style={{ color: prog.accent, fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}
                >
                  {prog.subtitle}
                </p>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-8" style={{ fontFamily: 'Open Sans, sans-serif', maxWidth: '400px' }}>
                  {prog.desc}
                </p>

                {/* Feature list */}
                <div className="flex flex-col gap-3 mb-8">
                  {prog.features.map((feat, fi) => {
                    const FIcon = feat.icon;
                    return (
                      <div
                        key={fi}
                        className="flex gap-3 p-4"
                        style={{ background: '#0f1923', borderLeft: `2px solid ${prog.accent}` }}
                      >
                        <FIcon className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: prog.accent }} />
                        <div>
                          <span className="text-white font-semibold text-sm block mb-0.5" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                            {feat.label}
                          </span>
                          <span className="text-gray-500 text-xs leading-snug" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                            {feat.detail}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Led by strip */}
                <div
                  className="flex items-center gap-3 pt-6 text-xs"
                  style={{ borderTop: `1px solid rgba(${accentRgb},0.15)` }}
                >
                  <div
                    className="flex-shrink-0 w-7 h-7 flex items-center justify-center text-white font-black text-xs"
                    style={{ background: prog.accent, borderRadius: '2px', fontFamily: 'Montserrat, sans-serif' }}
                  >
                    ★
                  </div>
                  <span className="text-gray-500" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    <span className="text-white font-semibold">Led by: </span>{prog.led}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ─── WARRIOR STRATEGY ────────────────────────────────────────────── */}
      {/* Asymmetric 2-col: bold headline left, expert responsibility grid right */}
      <section style={{ background: '#111b25' }} className="overflow-hidden">
        <div className="h-1 w-full" style={{ background: 'linear-gradient(to right, #c17a47, #e8a855, #7a9b8e)' }} />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* Left: Bold heading block */}
            <div className="px-8 md:px-14 lg:px-16 py-20 lg:py-28 flex flex-col justify-center" style={{ borderRight: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  The System
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl lg:text-6xl text-white leading-none mb-8"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
              >
                THE<br />COMBINED<br /><span style={{ color: '#c17a47' }}>WARRIOR<br />STRATEGY.</span>
              </h2>
              <p className="text-gray-400 text-base leading-relaxed mb-10 max-w-md" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                Rich and Christina each bring a distinct area of mastery. Together, they deliver a complete lifestyle transformation system under one roof — for adults who demand more from themselves.
              </p>
              <div>
                <button
                  className="inline-flex items-center gap-3 px-10 py-4 text-white font-bold text-sm tracking-widest uppercase transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                    fontFamily: 'Montserrat, sans-serif',
                    letterSpacing: '0.15em',
                    borderRadius: '3px',
                    boxShadow: '0 6px 24px rgba(193,122,71,0.35)',
                  }}
                >
                  Schedule Assessment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Expert cards stacked */}
            <div className="flex flex-col">
              {experts.map((expert, i) => {
                const accentRgb = expert.accent === '#c17a47' ? '193,122,71' : '122,155,142';
                return (
                  <div
                    key={i}
                    className="flex-1 px-8 md:px-12 py-14 relative overflow-hidden"
                    style={{
                      background: i === 0 ? '#0f1923' : '#0d151e',
                      borderBottom: i === 0 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                    }}
                  >
                    {/* Large decorative initial */}
                    <div
                      className="absolute top-6 right-6 text-9xl font-black leading-none select-none"
                      style={{ fontFamily: 'Montserrat, sans-serif', color: `rgba(${accentRgb},0.07)`, lineHeight: 1 }}
                    >
                      {expert.name.charAt(0)}
                    </div>

                    {/* Eyebrow accent */}
                    <div className="h-1 w-10 mb-6" style={{ background: expert.accent }} />

                    {/* Expert name */}
                    <h3
                      className="text-2xl text-white font-black mb-1 leading-tight"
                      style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '-0.01em' }}
                    >
                      {expert.name}
                    </h3>
                    <p
                      className="text-xs tracking-widest uppercase mb-6"
                      style={{ color: expert.accent, fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
                    >
                      {expert.role}
                    </p>

                    {/* Program list */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {expert.programs.map((prog, pi) => (
                        <div
                          key={pi}
                          className="flex items-center gap-2 text-sm text-gray-300 py-2"
                          style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', fontFamily: 'Open Sans, sans-serif' }}
                        >
                          <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: expert.accent }} />
                          {prog}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
