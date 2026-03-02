import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Shield, Dumbbell, Target, Heart, ArrowRight, CheckCircle } from 'lucide-react';

const RICH_IMG = '/Rich-Clarke.jpg';
const CHRISTINA_IMG = '/Christina-Archuleta.JPG';
const HERO_IMG = 'https://images.unsplash.com/photo-1710746904729-f3ad9f682bb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxneW0lMjBlcXVpcG1lbnQlMjB3ZWlnaHRzJTIwZHVtYmJlbGxzJTIwbW9kZXJufGVufDF8fHx8MTc3MjQwMTcyNXww&ixlib=rb-4.1.0&q=80&w=1080';

export function AboutPage() {
  const richCertifications = [
    { label: 'NSCA-CSCS', detail: 'Certified Strength & Conditioning Specialist' },
    { label: 'NASM-CPT', detail: 'Certified Personal Trainer' },
    { label: 'NESTA', detail: 'Specialist in Fitness Nutrition' },
    { label: '35+ Years', detail: 'Professional Experience' },
  ];

  const christinaCertifications = [
    { label: 'Level 4', detail: 'Krav Maga Instructor' },
    { label: '2nd Degree', detail: 'Black Belt' },
    { label: 'Civilian & LE', detail: 'Law Enforcement Training' },
    { label: 'F.A.S.T.', detail: 'Defense Certified' },
  ];

  const approachItems = [
    {
      icon: Target,
      num: '01',
      title: 'Proven Methods',
      desc: 'Decades of combined experience refined into actionable strategies that deliver real, measurable results for adults 40–60+.',
    },
    {
      icon: Heart,
      num: '02',
      title: 'Holistic Focus',
      desc: 'Mind, body, and safety working together for total warrior wellness — not isolated workouts or one-size-fits-all programs.',
    },
    {
      icon: Shield,
      num: '03',
      title: 'Warrior Mindset',
      desc: 'Building resilience, capability, and unshakeable confidence at every level of training — from beginner to advanced.',
    },
  ];

  return (
    <div style={{ background: '#0f1923' }}>

      {/* ─── PAGE HERO ─────────────────────────────────────────────────── */}
      {/* Full-width image with left-aligned stacked title, orange left accent bar */}
      <section className="relative overflow-hidden" style={{ minHeight: '420px' }}>
        <ImageWithFallback
          src={HERO_IMG}
          alt="Gym equipment weights dumbbells"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Strong left-to-right dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(15,25,35,0.98) 0%, rgba(15,25,35,0.85) 50%, rgba(15,25,35,0.4) 100%)',
          }}
        />
        {/* Bottom fade into page */}
        <div className="absolute bottom-0 left-0 right-0 h-24" style={{ background: 'linear-gradient(to top, #0f1923, transparent)' }} />
        {/* Orange left accent bar */}
        <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: 'linear-gradient(to bottom, transparent, #c17a47, transparent)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center" style={{ minHeight: '420px' }}>
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10" style={{ background: '#c17a47' }} />
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}
              >
                The Team
              </span>
            </div>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl text-white leading-none"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              MEET YOUR<br />
              <span style={{ color: '#c17a47' }}>COACHES.</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-lg" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Two elite experts. One unified mission — transforming the way adults 40–60+ train, protect, and live.
            </p>
          </div>
        </div>
      </section>

      {/* ─── RICH CLARKE ────────────────────────────────────────────────── */}
      {/* Full-width horizontal strip: image left (55%) + content right (45%) */}
      <section className="relative overflow-hidden" style={{ background: '#111b25' }}>
        <div className="flex flex-col lg:flex-row" style={{ minHeight: '600px' }}>

          {/* Image panel — left */}
          <div className="relative w-full lg:w-[55%] overflow-hidden" style={{ minHeight: '400px' }}>
            <ImageWithFallback
              src={RICH_IMG}
              alt="Rich Clarke — Fitness Director"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: 'top' }}
            />
            {/* Right-side fade into content panel */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, rgba(17,27,37,0) 50%, rgba(17,27,37,1) 100%)' }}
            />
            {/* bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, rgba(17,27,37,0.95), transparent)' }} />

            {/* Large decorative "01" */}
            <div
              className="absolute top-6 left-6 leading-none select-none text-8xl font-black"
              style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(193,122,71,0.2)', zIndex: 2 }}
            >
              01
            </div>

            {/* Bottom name badge */}
            <div
              className="absolute bottom-6 left-6 px-5 py-3"
              style={{ background: 'rgba(15,25,35,0.92)', borderLeft: '3px solid #c17a47' }}
            >
              <p className="text-white font-bold text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>Rich Clarke</p>
              <p className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                NSCA-CSCS · NASM · NESTA
              </p>
            </div>
          </div>

          {/* Content panel — right */}
          <div className="w-full lg:w-[45%] flex flex-col justify-center px-8 md:px-12 lg:px-14 py-14">
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-6">
              <div className="h-1 w-10" style={{ background: '#c17a47' }} />
              <span
                className="text-xs tracking-widest uppercase px-3 py-1"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  letterSpacing: '0.2em',
                  color: '#c17a47',
                  border: '1px solid rgba(193,122,71,0.35)',
                  background: 'rgba(193,122,71,0.1)',
                  borderRadius: '2px',
                }}
              >
                Fitness Director
              </span>
            </div>

            {/* Name */}
            <h2
              className="text-4xl md:text-5xl text-white leading-none mb-2"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
            >
              RICH<br />CLARKE
            </h2>
            <p className="mb-8 text-sm tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}>
              Longevity & Fitness Expert
            </p>

            {/* Bio */}
            <p className="text-gray-300 leading-relaxed mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              With over <strong className="text-white">35 years</strong> of experience in the fitness industry, Rich Clarke is a specialist in human longevity and performance optimization. His mission: equip every client with the <strong className="text-white">"Warrior" mindset</strong> needed to thrive at any age.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Rich combines cutting-edge science with time-tested principles, focusing on functional strength, metabolic health, and sustainable nutrition strategies that fuel the body for life's demands.
            </p>

            {/* Certifications grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {richCertifications.map((cert, i) => (
                <div
                  key={i}
                  className="p-4"
                  style={{ background: '#0f1923', borderLeft: '2px solid #c17a47', borderRadius: '2px' }}
                >
                  <div className="text-white font-black text-sm mb-0.5" style={{ fontFamily: 'Montserrat, sans-serif' }}>{cert.label}</div>
                  <div className="text-gray-500 text-xs leading-snug" style={{ fontFamily: 'Open Sans, sans-serif' }}>{cert.detail}</div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <blockquote
              className="relative pl-5"
              style={{ borderLeft: '3px solid #c17a47' }}
            >
              <p className="text-gray-300 italic leading-relaxed text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                "I don't train people to look good. I train them to live powerfully, move confidently, and age without limits."
              </p>
              <p className="text-xs font-bold mt-2 tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}>— Rich Clarke</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ─── CHRISTINA ARCHULETA ────────────────────────────────────────── */}
      {/* Alternated: content left (45%) + image right (55%) — dark background variation */}
      <section className="relative overflow-hidden" style={{ background: '#0f1923' }}>
        <div className="flex flex-col lg:flex-row" style={{ minHeight: '600px' }}>

          {/* Content panel — left */}
          <div
            className="w-full lg:w-[45%] flex flex-col justify-center px-8 md:px-12 lg:px-14 py-14 order-2 lg:order-1"
            style={{ borderRight: '1px solid rgba(255,255,255,0.04)' }}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-4 mb-6">
              <div className="h-1 w-10" style={{ background: '#7a9b8e' }} />
              <span
                className="text-xs tracking-widest uppercase px-3 py-1"
                style={{
                  fontFamily: 'Montserrat, sans-serif',
                  letterSpacing: '0.2em',
                  color: '#7a9b8e',
                  border: '1px solid rgba(122,155,142,0.35)',
                  background: 'rgba(122,155,142,0.08)',
                  borderRadius: '2px',
                }}
              >
                Protection Specialist
              </span>
            </div>

            {/* Name */}
            <h2
              className="text-4xl md:text-5xl text-white leading-none mb-2"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
            >
              CHRISTINA<br />ARCHULETA
            </h2>
            <p className="mb-8 text-sm tracking-widest uppercase" style={{ color: '#7a9b8e', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}>
              Personal Protection Specialist
            </p>

            {/* Bio */}
            <p className="text-gray-300 leading-relaxed mb-4" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Christina Archuleta is a <strong className="text-white">Level 4 Krav Maga Instructor</strong> and <strong className="text-white">2nd Degree Black Belt</strong> who specializes in empowering civilians and law enforcement with practical, effective self-defense skills. Her philosophy: <strong className="text-white">"Confidence Through Capability."</strong>
            </p>
            <p className="text-gray-400 leading-relaxed mb-8" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Christina's training focuses on real-world situational awareness, functional defensive techniques, and the mental resilience needed to navigate any threat with composure and control.
            </p>

            {/* Certifications grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {christinaCertifications.map((cert, i) => (
                <div
                  key={i}
                  className="p-4"
                  style={{ background: '#111b25', borderLeft: '2px solid #7a9b8e', borderRadius: '2px' }}
                >
                  <div className="text-white font-black text-sm mb-0.5" style={{ fontFamily: 'Montserrat, sans-serif' }}>{cert.label}</div>
                  <div className="text-gray-500 text-xs leading-snug" style={{ fontFamily: 'Open Sans, sans-serif' }}>{cert.detail}</div>
                </div>
              ))}
            </div>

            {/* Quote */}
            <blockquote
              className="relative pl-5"
              style={{ borderLeft: '3px solid #7a9b8e' }}
            >
              <p className="text-gray-300 italic leading-relaxed text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                "True safety isn't about avoiding danger — it's about knowing you have the skills and confidence to handle whatever comes your way."
              </p>
              <p className="text-xs font-bold mt-2 tracking-widest uppercase" style={{ color: '#7a9b8e', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.15em' }}>— Christina Archuleta</p>
            </blockquote>
          </div>

          {/* Image panel — right */}
          <div className="relative w-full lg:w-[55%] overflow-hidden order-1 lg:order-2" style={{ minHeight: '400px' }}>
            <ImageWithFallback
              src={CHRISTINA_IMG}
              alt="Christina Archuleta — Self Defense Expert"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Left-side fade into content panel */}
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to left, rgba(15,25,35,0) 50%, rgba(15,25,35,1) 100%)' }}
            />
            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, rgba(15,25,35,0.95), transparent)' }} />

            {/* Large decorative "02" */}
            <div
              className="absolute top-6 right-6 leading-none select-none text-8xl font-black"
              style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(122,155,142,0.2)', zIndex: 2 }}
            >
              02
            </div>

            {/* Bottom name badge */}
            <div
              className="absolute bottom-6 right-6 px-5 py-3"
              style={{ background: 'rgba(15,25,35,0.92)', borderRight: '3px solid #7a9b8e' }}
            >
              <p className="text-white font-bold text-lg text-right" style={{ fontFamily: 'Montserrat, sans-serif' }}>Christina Archuleta</p>
              <p className="text-xs tracking-widest uppercase text-right" style={{ color: '#7a9b8e', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                Level 4 Krav Maga · 2nd Degree Black Belt
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── COMBINED APPROACH ──────────────────────────────────────────── */}
      {/* Full-width heading strip + 3-column numbered approach cards — no borders, dark gym aesthetic */}
      <section style={{ background: '#111b25' }} className="overflow-hidden">

        {/* Top accent bar */}
        <div className="h-1 w-full" style={{ background: 'linear-gradient(to right, #c17a47, #e8a855, #7a9b8e)' }} />

        {/* Heading row */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  Together
                </span>
              </div>
              <h2
                className="text-4xl md:text-6xl text-white leading-none"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                A UNIFIED<br />
                APPROACH TO<br />
                <span style={{ color: '#c17a47' }}>EXCELLENCE.</span>
              </h2>
            </div>
            <p className="text-gray-400 max-w-sm text-base leading-relaxed md:pb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Rich and Christina bring complementary expertise together — so you get total-body strength, protection skills, and nutritional precision under one roof.
            </p>
          </div>
        </div>

        {/* 3-column approach grid */}
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {approachItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="group relative p-10 overflow-hidden"
                style={{
                  borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  background: i === 1 ? '#0d151e' : '#111b25',
                }}
              >
                {/* Huge decorative number */}
                <div
                  className="text-9xl font-black leading-none mb-2 select-none"
                  style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(193,122,71,0.08)', lineHeight: 1 }}
                >
                  {item.num}
                </div>

                {/* Icon */}
                <div
                  className="w-14 h-14 flex items-center justify-center mb-6"
                  style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '3px' }}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3
                  className="text-white text-2xl font-bold mb-4 leading-tight"
                  style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '-0.01em' }}
                >
                  {item.title}
                </h3>

                {/* Desc */}
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  {item.desc}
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

        {/* Bottom CTA strip */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-6 px-8 md:px-14 py-10"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#0f1923' }}
        >
          <div>
            <p className="text-white font-bold text-lg" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ready to train with Rich & Christina?
            </p>
            <p className="text-gray-500 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Start with a free Warrior Readiness Assessment — no commitment required.
            </p>
          </div>
          <button
            className="inline-flex items-center gap-3 px-10 py-4 text-white font-bold text-sm tracking-widest uppercase transition-all hover:scale-105 flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #c17a47, #e8a855)',
              fontFamily: 'Montserrat, sans-serif',
              letterSpacing: '0.15em',
              borderRadius: '3px',
              boxShadow: '0 6px 24px rgba(193,122,71,0.35)',
            }}
          >
            Get Free Assessment
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
