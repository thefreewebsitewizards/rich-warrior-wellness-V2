import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import logoImage from '../../assets/6881a304c583d6bd0e57197fc5b18d22f7a87fba.png';

export function Footer() {
  return (
    <footer style={{ background: '#080f17' }}>
      {/* Top accent line */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #c17a47, #e8a855, #c17a47)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-4 mb-6">
              <img
                src={logoImage}
                alt="Focused Warrior Wellness"
                className="h-16 w-16 object-contain rounded-full"
              />
              <div>
                <div
                  className="text-xl tracking-widest uppercase"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800, color: '#e8a855', letterSpacing: '0.1em' }}
                >
                  Warrior Wellness
                </div>
                <div
                  className="text-xs tracking-widest uppercase"
                  style={{ color: '#7a9b8e', letterSpacing: '0.2em' }}
                >
                  Colorado
                </div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
              Colorado's premier holistic fitness and personal protection studio. Strength, security, and longevity — built for the modern adult warrior.
            </p>
            <p
              className="text-sm tracking-widest uppercase"
              style={{ fontFamily: 'Montserrat, sans-serif', color: '#c17a47', letterSpacing: '0.15em' }}
            >
              Self Defense · Fitness · Nutrition
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm tracking-widest uppercase mb-6 text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
            >
              Navigate
            </h4>
            <ul className="space-y-3">
              {[
                { label: 'Home', id: 'home' },
                { label: 'About Us', id: 'about' },
                { label: 'Programs', id: 'services' },
                { label: 'Resources', id: 'resources' },
                { label: 'Contact', id: 'contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-cta transition-colors text-sm"
                    style={{ fontFamily: 'Open Sans, sans-serif' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm tracking-widest uppercase mb-6 text-white"
              style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.2em' }}
            >
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-cta mt-1 flex-shrink-0" />
                <a
                  href="mailto:coach@warriorwellnessco.com"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                  style={{ fontFamily: 'Open Sans, sans-serif' }}
                >
                  coach@warriorwellnessco.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-cta mt-1 flex-shrink-0" />
                <div className="text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>
                  <p className="text-gray-400">
                    <span className="text-white font-semibold">Rich:</span>{' '}
                    <a href="tel:9706916722" className="text-gray-400 hover:text-white transition-colors">970-691-6722</a>
                  </p>
                  <p className="text-gray-400 mt-1">
                    <span className="text-white font-semibold">Christina:</span>{' '}
                    <a href="tel:9707911782" className="text-gray-400 hover:text-white transition-colors">970-791-1782</a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-cta mt-1 flex-shrink-0" />
                <span className="text-gray-400 text-sm" style={{ fontFamily: 'Open Sans, sans-serif' }}>Colorado</span>
              </div>
            </div>

            {/* Social */}
            <div className="mt-6">
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Instagram, label: 'Instagram' },
                  { icon: Linkedin, label: 'LinkedIn' },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-9 h-9 flex items-center justify-center border border-white/10 hover:border-cta hover:text-cta transition-all text-gray-400"
                    style={{ borderRadius: '4px' }}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            © {new Date().getFullYear()} Warrior Wellness Colorado. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs" style={{ fontFamily: 'Open Sans, sans-serif' }}>
            Strength · Security · Longevity
          </p>
        </div>
      </div>
    </footer>
  );
}
