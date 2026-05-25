"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Globe as Facebook, MessageCircle as Twitter, Briefcase as Linkedin, Camera as Instagram } from 'lucide-react';
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span
                className="text-amber-400 font-bold text-2xl tracking-widest uppercase block"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Athenaeum
              </span>
              <span className="text-white/50 text-xs tracking-[0.3em] uppercase">
                Museum of Art &amp; History
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Inspiring curiosity, fostering understanding, and celebrating the breadth of human creativity and achievement since 1887.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200" aria-label="Twitter">
                <Twitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 bg-white/10 hover:bg-amber-600 flex items-center justify-center transition-colors duration-200" aria-label="LinkedIn">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-amber-300 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit Info */}
          <div>
            <h4 className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              Museum Hours
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="flex justify-between gap-4">
                <span>Monday</span><span className="text-white/40">Closed</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Tue – Thu</span><span>10am – 5pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Friday</span><span>10am – 9pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span><span>9am – 6pm</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span><span>11am – 5pm</span>
              </li>
            </ul>
            <div className="mt-5 pt-5 border-t border-white/10">
              <p className="text-xs text-amber-400 font-medium uppercase tracking-wide">Late Night Fridays</p>
              <p className="text-xs text-white/50 mt-1">Open until 9pm every Friday with special programming</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-amber-400 text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-white/60">
                <MapPin size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <span>1200 Museum Boulevard<br />New York, NY 10001</span>
              </li>
              <li className="flex gap-3 text-sm text-white/60">
                <Phone size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <a href="tel:+12125550100" className="hover:text-amber-300 transition-colors">
                  +1 (212) 555-0100
                </a>
              </li>
              <li className="flex gap-3 text-sm text-white/60">
                <Mail size={16} className="text-amber-400 mt-0.5 shrink-0" />
                <a href="mailto:info@athenaeum.org" className="hover:text-amber-300 transition-colors">
                  info@athenaeum.org
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} Athenaeum Museum of Art &amp; History. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white/70 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
