import { Hexagon, Linkedin, Twitter, Github, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Technology', href: '#technology' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

// TODO: Replace placeholder social media links with your actual profile URLs
const socials = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
];

export function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-700 dark:bg-navy-900 text-navy-50 relative overflow-hidden">
      {/* Top gradient line */}
      <div className="h-1 accent-bg" />

      <div className="container-max section-pad !py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              {/* TODO: Replace Hexagon icon with your own logo SVG */}
              <Hexagon className="w-8 h-8 accent-bg text-white p-1 rounded-lg" />
              <span className="font-display font-bold text-lg">
                Hermes <span className="accent-text">Infotech</span>
              </span>
            </div>
            <p className="text-sm text-navy-100/60 leading-relaxed max-w-xs">
              Singapore's trusted IT services partner, delivering excellence through our
              onsite-offshore model and industry veteran expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-navy-50/80">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className="text-sm text-navy-100/60 hover:text-white hover:accent-text transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-wider mb-4 text-navy-50/80">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-navy-100/60">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 accent-text" />
                <span>10 Anson Road #22-15, International Plaza, Singapore-079903</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0 accent-text" />
                <a href="tel:+6584505354" className="hover:text-white transition-colors">+65 8450 5354</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0 accent-text" />
                <a href="mailto:martin@hermesinfotech.online" className="hover:text-white transition-colors break-all">
                  martin@hermesinfotech.online
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-navy-100/50">
            &copy; 2026 Hermes Infotech. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:scale-110 hover:accent-bg hover:text-white transition-all"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
