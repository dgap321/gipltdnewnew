
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const companyLinks = [
    { name: 'About Us', path: '/about' },
    { name: 'Vision', path: '/about' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact', path: '/contact' }
  ];

  const solutionLinks = [
    { name: 'MLFF Tolling Software', path: '/solutions' },
    { name: 'ATMS Software', path: '/solutions' },
    { name: 'Highway Monitoring Platform', path: '/solutions' },
    { name: 'Integration & Analytics', path: '/solutions' }
  ];

  return (
    <footer className="bg-muted border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <img
              src="https://horizons-cdn.hostinger.com/7038c288-3635-4816-a4a7-e3fd770c294e/fb144cfcbc6707d9c128a4130b04099d.png"
              alt="Gauravi Infrastructure Pvt Ltd logo"
              className="h-10 w-auto mb-4"
            />
            <span className="text-lg font-bold text-[hsl(var(--heading-color))]" style={{ letterSpacing: '-0.01em' }}>
              Gauravi Infrastructure Private Limited
            </span>
            <p className="mt-4 text-sm leading-relaxed text-[hsl(var(--text-color))] opacity-90">
              Indigenous software platforms for intelligent tolling and highway management across modern India.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <span className="text-sm font-bold tracking-wide uppercase text-[hsl(var(--heading-color))]">Company</span>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-[hsl(var(--text-color))] hover:text-[hsl(var(--primary))] hover:underline transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions Links */}
          <div>
            <span className="text-sm font-bold tracking-wide uppercase text-[hsl(var(--heading-color))]">Solutions</span>
            <ul className="mt-4 space-y-3">
              {solutionLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-[hsl(var(--text-color))] hover:text-[hsl(var(--primary))] hover:underline transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Locations */}
          <div>
            <span className="text-sm font-bold tracking-wide uppercase text-[hsl(var(--heading-color))]">Offices</span>
            <div className="mt-4 space-y-4">
              <div>
                <div className="flex items-start gap-2 text-[hsl(var(--text-color))]">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[hsl(var(--primary))]" />
                  <div>
                    <p className="text-sm font-bold text-[hsl(var(--heading-color))]">Head Office</p>
                    <p className="text-sm mt-1">Jamshedpur, Jharkhand</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-2 text-[hsl(var(--text-color))]">
                  <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0 text-[hsl(var(--primary))]" />
                  <div>
                    <p className="text-sm font-bold text-[hsl(var(--heading-color))]">Regional Office</p>
                    <p className="text-sm mt-1">Noida, Uttar Pradesh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <span className="text-sm font-bold tracking-wide uppercase text-[hsl(var(--heading-color))]">Contact</span>
            <div className="mt-4 space-y-3">
              <div className="flex items-center gap-2 text-[hsl(var(--text-color))]">
                <Mail className="h-4 w-4 flex-shrink-0 text-[hsl(var(--primary))]" />
                <a
                  href="mailto:info@gauraviinfra.com"
                  className="text-sm font-medium hover:text-[hsl(var(--primary))] hover:underline transition-colors duration-200"
                >
                  info@gauraviinfra.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-[hsl(var(--text-color))]">
                <Phone className="h-4 w-4 flex-shrink-0 text-[hsl(var(--primary))]" />
                <span className="text-sm font-medium">+91-XXXXXXXXXX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[hsl(var(--text-color))] opacity-80">
              © 2026 Gauravi Infrastructure Pvt Ltd. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/contact" className="text-sm text-[hsl(var(--text-color))] font-medium hover:text-[hsl(var(--primary))] hover:underline transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/contact" className="text-sm text-[hsl(var(--text-color))] font-medium hover:text-[hsl(var(--primary))] hover:underline transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
