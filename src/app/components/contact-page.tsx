import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Shield, Clock, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const HERO_IMG = 'https://images.unsplash.com/photo-1758875568671-9fa1829fe1e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlbmd0aCUyMHRyYWluaW5nJTIwb2xkZXIlMjBhZHVsdHMlMjBiYXJiZWxsJTIwd29ya291dHxlbnwxfHx8fDE3NzI0MDE3MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080';

const interestOptions = [
  'Functional Fitness & Strength',
  'Nutrition & Supplement Strategy',
  'Personal Protection & Self-Defense',
  'Mobility / Rock Steady Boxing',
];

const whatToExpect = [
  {
    num: '01',
    icon: Mail,
    title: 'Personalized Strategy',
    desc: 'No cookie-cutter programs. Every plan is tailored to your unique goals, fitness level, and schedule.',
    accent: '#c17a47',
  },
  {
    num: '02',
    icon: Phone,
    title: 'Expert Guidance',
    desc: 'Direct access to Rich and Christina — experienced professionals, no middlemen, no runaround.',
    accent: '#7a9b8e',
  },
  {
    num: '03',
    icon: Shield,
    title: 'No Pressure',
    desc: "This is a conversation, not a sales pitch. We're here to help you thrive — on your terms, at your pace.",
    accent: '#c17a47',
  },
];

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interests: [] as string[],
    goal: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleCheckboxChange = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', phone: '', interests: [], goal: '' });
    setIsSubmitted(false);
  };

  const inputStyle = {
    background: '#0f1923',
    border: '1px solid rgba(193,122,71,0.2)',
    borderRadius: '3px',
    fontFamily: 'Open Sans, sans-serif',
    outline: 'none',
    color: 'white',
  };

  return (
    <div style={{ background: '#0f1923' }}>

      {/* ─── PAGE HERO ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: '420px' }}>
        <ImageWithFallback
          src={HERO_IMG}
          alt="Strength training older adults barbell workout"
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
                Take Action
              </span>
            </div>
            <h1
              className="text-5xl md:text-7xl lg:text-8xl text-white leading-none"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.03em' }}
            >
              WARRIOR<br />READINESS<br />
              <span style={{ color: '#c17a47' }}>ASSESSMENT.</span>
            </h1>
            <p className="text-gray-400 text-lg mt-6 max-w-lg" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              One conversation. A personalized warrior plan. Built for where you are now — and where you want to be.
            </p>
          </div>
        </div>
      </section>

      {/* ─── MAIN CONTENT: Contact Left / Form Right ──────────────────────── */}
      <section style={{ background: '#111b25' }} className="overflow-hidden">

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5">

            {/* Left — Contact panel (2/5 width) */}
            <div
              className="lg:col-span-2 px-8 md:px-12 lg:px-14 py-20 flex flex-col relative overflow-hidden"
              style={{ background: '#0f1923', borderRight: '1px solid rgba(255,255,255,0.05)' }}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  Get in Touch
                </span>
              </div>

              <h2
                className="text-3xl md:text-4xl text-white leading-tight mb-10"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                MEET YOUR<br />
                <span style={{ color: '#c17a47' }}>COACHES.</span>
              </h2>

              {/* Contact items */}
              <div className="flex flex-col gap-6 mb-10">
                {/* Email */}
                <div
                  className="flex items-start gap-4 p-5"
                  style={{ background: '#111b25', borderLeft: '3px solid #c17a47' }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(193,122,71,0.15)', borderRadius: '3px' }}
                  >
                    <Mail className="w-5 h-5" style={{ color: '#c17a47' }} />
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                      Email
                    </p>
                    <a
                      href="mailto:coach@warriorwellnessco.com"
                      className="text-gray-300 text-sm hover:text-white transition-colors"
                      style={{ fontFamily: 'Open Sans, sans-serif' }}
                    >
                      coach@warriorwellnessco.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div
                  className="flex items-start gap-4 p-5"
                  style={{ background: '#111b25', borderLeft: '3px solid #c17a47' }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(193,122,71,0.15)', borderRadius: '3px' }}
                  >
                    <Phone className="w-5 h-5" style={{ color: '#c17a47' }} />
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-2" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                      Phone
                    </p>
                    <div className="flex flex-col gap-1 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      <p>
                        <span className="text-white font-semibold">Rich: </span>
                        <a href="tel:970-691-6722" className="text-gray-400 hover:text-white transition-colors">970-691-6722</a>
                      </p>
                      <p>
                        <span className="text-white font-semibold">Christina: </span>
                        <a href="tel:970-791-1782" className="text-gray-400 hover:text-white transition-colors">970-791-1782</a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div
                  className="flex items-start gap-4 p-5"
                  style={{ background: '#111b25', borderLeft: '3px solid #c17a47' }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(193,122,71,0.15)', borderRadius: '3px' }}
                  >
                    <MapPin className="w-5 h-5" style={{ color: '#c17a47' }} />
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                      Location
                    </p>
                    <p className="text-gray-300 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>Colorado</p>
                  </div>
                </div>

                {/* Response time */}
                <div
                  className="flex items-start gap-4 p-5"
                  style={{ background: '#111b25', borderLeft: '3px solid #7a9b8e' }}
                >
                  <div
                    className="flex-shrink-0 w-10 h-10 flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(122,155,142,0.15)', borderRadius: '3px' }}
                  >
                    <Clock className="w-5 h-5" style={{ color: '#7a9b8e' }} />
                  </div>
                  <div>
                    <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#7a9b8e', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                      Response Time
                    </p>
                    <p className="text-gray-300 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                      Within 24 hours. Your information is kept strictly confidential.
                    </p>
                  </div>
                </div>
              </div>

              {/* Separator */}
              <div className="h-px mb-10" style={{ background: 'rgba(255,255,255,0.05)' }} />

              {/* Bold descriptor */}
              <div>
                <p
                  className="text-xs tracking-widest uppercase mb-4"
                  style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.25em' }}
                >
                  The Warrior Standard
                </p>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  We believe every adult deserves a health strategy built around their life — their goals, their body, their timeline. No templates. No excuses.
                </p>
              </div>

              {/* Large decorative text */}
              <div
                className="absolute bottom-0 right-0 text-9xl font-black leading-none select-none"
                style={{ fontFamily: 'Montserrat, sans-serif', color: 'rgba(193,122,71,0.05)', lineHeight: 0.85 }}
              >
                WW
              </div>
            </div>

            {/* Right — Assessment Form (3/5 width) */}
            <div className="lg:col-span-3 px-8 md:px-12 lg:px-14 py-20">

              {!isSubmitted ? (
                <>
                  {/* Form header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-px w-10" style={{ background: '#c17a47' }} />
                    <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                      Free Assessment
                    </span>
                  </div>
                  <h2
                    className="text-3xl md:text-4xl text-white leading-none mb-3"
                    style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
                  >
                    COMPLETE YOUR<br />
                    <span style={{ color: '#c17a47' }}>ASSESSMENT.</span>
                  </h2>
                  <p className="text-gray-500 mb-10 text-sm leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif', maxWidth: '440px' }}>
                    Help us understand your goals so we can build a personalized warrior plan. Takes less than 3 minutes.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="name-contact"
                        className="block text-xs font-bold tracking-widest uppercase mb-2"
                        style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name-contact"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="John Doe"
                        className="w-full px-5 py-4 placeholder-gray-600"
                        style={inputStyle}
                        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.6)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.2)'; }}
                      />
                    </div>

                    {/* Email + Phone inline */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="email-contact"
                          className="block text-xs font-bold tracking-widest uppercase mb-2"
                          style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email-contact"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          placeholder="john@example.com"
                          className="w-full px-5 py-4 placeholder-gray-600"
                          style={inputStyle}
                          onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.6)'; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.2)'; }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone-contact"
                          className="block text-xs font-bold tracking-widest uppercase mb-2"
                          style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
                        >
                          Phone *
                        </label>
                        <input
                          type="tel"
                          id="phone-contact"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          placeholder="(970) 123-4567"
                          className="w-full px-5 py-4 placeholder-gray-600"
                          style={inputStyle}
                          onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.6)'; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.2)'; }}
                        />
                      </div>
                    </div>

                    {/* Interests checkboxes */}
                    <div>
                      <label className="block text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                        I Am Most Interested In: *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {interestOptions.map((interest) => (
                          <label
                            key={interest}
                            className="flex items-start gap-3 p-4 cursor-pointer transition-all"
                            style={{
                              background: formData.interests.includes(interest) ? 'rgba(193,122,71,0.1)' : '#0f1923',
                              border: `1px solid ${formData.interests.includes(interest) ? 'rgba(193,122,71,0.5)' : 'rgba(193,122,71,0.15)'}`,
                              borderRadius: '3px',
                            }}
                          >
                            <input
                              type="checkbox"
                              checked={formData.interests.includes(interest)}
                              onChange={() => handleCheckboxChange(interest)}
                              className="mt-1 w-4 h-4 cursor-pointer flex-shrink-0"
                              style={{ accentColor: '#c17a47' }}
                            />
                            <span className="text-gray-300 text-sm leading-snug" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                              {interest}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Goal textarea */}
                    <div>
                      <label
                        htmlFor="goal-contact"
                        className="block text-xs font-bold tracking-widest uppercase mb-2"
                        style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
                      >
                        Your #1 Goal for the Next 90 Days *
                      </label>
                      <textarea
                        id="goal-contact"
                        value={formData.goal}
                        onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                        required
                        rows={5}
                        className="w-full px-5 py-4 placeholder-gray-600 resize-none"
                        style={inputStyle}
                        placeholder="Tell us about your primary goal — e.g. 'I want to build functional strength so I can hike with confidence' or 'I want to learn self-defense skills to feel safer'"
                        onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.6)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(193,122,71,0.2)'; }}
                      />
                      <p className="text-gray-600 text-xs mt-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                        Be as specific as possible — this helps us personalize your warrior program.
                      </p>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={formData.interests.length === 0}
                      className="w-full py-5 text-white font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 transition-all hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
                      style={{
                        background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                        fontFamily: 'Montserrat, sans-serif',
                        letterSpacing: '0.15em',
                        borderRadius: '3px',
                        boxShadow: '0 8px 30px rgba(193,122,71,0.4)',
                      }}
                    >
                      <Send className="w-5 h-5" />
                      Submit My Assessment
                    </button>
                  </form>
                </>
              ) : (
                /* ─── SUCCESS STATE ─────────────────────────── */
                <div
                  className="py-14 px-8 text-center"
                  style={{ background: '#0f1923', borderTop: '3px solid #c17a47', borderRadius: '3px' }}
                >
                  <div
                    className="w-20 h-20 flex items-center justify-center mx-auto mb-8"
                    style={{ background: 'rgba(193,122,71,0.15)', border: '2px solid rgba(193,122,71,0.4)', borderRadius: '50%' }}
                  >
                    <CheckCircle className="w-10 h-10" style={{ color: '#c17a47' }} />
                  </div>

                  <h2 className="text-3xl text-white mb-4" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}>
                    ASSESSMENT<br /><span style={{ color: '#c17a47' }}>SUBMITTED!</span>
                  </h2>
                  <p className="text-gray-400 mb-10 max-w-md mx-auto leading-relaxed" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                    Thank you, <strong className="text-white">{formData.name}</strong>! We will reach out within 24 hours to discuss your personalized warrior strategy.
                  </p>

                  {/* What happens next */}
                  <div className="text-left max-w-md mx-auto mb-10 p-6" style={{ background: '#111b25', borderRadius: '3px' }}>
                    <h3 className="text-white font-bold mb-5 text-sm tracking-widest uppercase" style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}>
                      What Happens Next
                    </h3>
                    <div className="flex flex-col gap-4">
                      {[
                        "We'll review your goals and selected areas of interest",
                        'Rich or Christina will contact you to schedule a consultation',
                        "Together, we'll build your personalized Warrior Wellness plan",
                      ].map((step, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <div
                            className="flex-shrink-0 w-7 h-7 flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: 'linear-gradient(135deg, #c17a47, #e8a855)', borderRadius: '3px', fontFamily: 'Montserrat, sans-serif' }}
                          >
                            {i + 1}
                          </div>
                          <p className="text-gray-400 text-sm leading-snug pt-0.5" style={{ fontFamily: 'Open Sans, sans-serif' }}>{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 text-sm hover:text-white transition-colors"
                    style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em' }}
                  >
                    <ArrowRight className="w-4 h-4" />
                    Submit Another Assessment
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHAT TO EXPECT ──────────────────────────────────────────────── */}
      {/* Numbered full-bleed 3-col strip, consistent with other pages */}
      <section style={{ background: '#0f1923' }} className="overflow-hidden">
        <div className="h-1 w-full" style={{ background: 'linear-gradient(to right, #c17a47, #e8a855, #7a9b8e)' }} />

        {/* Heading row */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="h-px w-10" style={{ background: '#c17a47' }} />
                <span className="text-xs tracking-widest uppercase" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.3em' }}>
                  The Process
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl text-white leading-none"
                style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, letterSpacing: '-0.02em' }}
              >
                WHAT TO<br />
                <span style={{ color: '#c17a47' }}>EXPECT.</span>
              </h2>
            </div>
            <p className="text-gray-500 max-w-xs text-sm leading-relaxed md:pb-2" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Three commitments we make to every warrior who reaches out.
            </p>
          </div>
        </div>

        {/* 3-col numbered cards */}
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          {whatToExpect.map((item, i) => {
            const Icon = item.icon;
            const accentRgb = item.accent === '#c17a47' ? '193,122,71' : '122,155,142';
            return (
              <div
                key={i}
                className="group relative p-10 overflow-hidden"
                style={{
                  borderRight: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  background: i === 1 ? '#111b25' : '#0f1923',
                }}
              >
                {/* Decorative large number */}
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
                  className="text-white text-2xl font-bold mb-4"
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

        {/* Bottom tight CTA strip */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 px-8 md:px-14 py-8"
          style={{ background: 'rgba(193,122,71,0.06)', borderTop: '1px solid rgba(193,122,71,0.15)' }}
        >
          <div>
            <p className="text-white font-bold text-sm" style={{ fontFamily: 'Montserrat, sans-serif' }}>
              Ready to start your warrior journey?
            </p>
            <p className="text-gray-500 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Fill out the assessment above — it takes less than 3 minutes.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:970-691-6722" className="text-sm hover:text-white transition-colors" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif' }}>
              Call Rich: 970-691-6722
            </a>
            <a href="mailto:coach@warriorwellnessco.com" className="text-sm hover:text-white transition-colors" style={{ color: '#c17a47', fontFamily: 'Montserrat, sans-serif' }}>
              coach@warriorwellnessco.com
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
