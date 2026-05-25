"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Globe as Facebook, MessageCircle as Twitter, Briefcase as Linkedin, Camera as Instagram, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-24 bg-[#0f1f3d] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/museum-reception-desk.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Athenaeum Museum
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Contact Us
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mb-6" />
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            We would love to hear from you. Whether you have a question about our exhibitions, need help planning your visit, or want to explore partnership opportunities, our team is here to help.
          </p>
        </div>
      </section>

      {/* CONTACT GRID */}
      <section className="py-20 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* CONTACT INFO */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <div className="w-12 h-0.5 bg-amber-500 mb-4" />
                <h2
                  className="text-2xl font-bold text-[#0f1f3d] mb-6"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Get in Touch
                </h2>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-600 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#0f1f3d] font-semibold text-sm mb-1">Address</p>
                    <p className="text-[#4a4a4a] text-sm leading-relaxed">
                      1200 Museum Boulevard<br />New York, NY 10001<br />United States
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-600 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#0f1f3d] font-semibold text-sm mb-1">Phone</p>
                    <a href="tel:+12125550100" className="text-[#4a4a4a] text-sm hover:text-amber-700 transition-colors">
                      +1 (212) 555-0100
                    </a>
                    <p className="text-[#4a4a4a]/60 text-xs mt-0.5">Tue–Sun, 9am–5pm</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-600 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#0f1f3d] font-semibold text-sm mb-1">Email</p>
                    <a href="mailto:info@athenaeum.org" className="text-[#4a4a4a] text-sm hover:text-amber-700 transition-colors block">
                      info@athenaeum.org
                    </a>
                    <a href="mailto:press@athenaeum.org" className="text-[#4a4a4a] text-sm hover:text-amber-700 transition-colors block mt-0.5">
                      press@athenaeum.org
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-amber-600 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#0f1f3d] font-semibold text-sm mb-1">Response Time</p>
                    <p className="text-[#4a4a4a] text-sm">We aim to respond to all enquiries within 2 business days.</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <p className="text-[#0f1f3d] font-semibold text-sm mb-4">Follow Us</p>
                <div className="flex gap-3">
                  <a href="#" className="w-9 h-9 bg-[#0f1f3d] hover:bg-amber-600 flex items-center justify-center text-white transition-colors duration-200" aria-label="Facebook">
                    <Facebook size={16} />
                  </a>
                  <a href="#" className="w-9 h-9 bg-[#0f1f3d] hover:bg-amber-600 flex items-center justify-center text-white transition-colors duration-200" aria-label="Twitter">
                    <Twitter size={16} />
                  </a>
                  <a href="#" className="w-9 h-9 bg-[#0f1f3d] hover:bg-amber-600 flex items-center justify-center text-white transition-colors duration-200" aria-label="Instagram">
                    <Instagram size={16} />
                  </a>
                  <a href="#" className="w-9 h-9 bg-[#0f1f3d] hover:bg-amber-600 flex items-center justify-center text-white transition-colors duration-200" aria-label="LinkedIn">
                    <Linkedin size={16} />
                  </a>
                </div>
              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="lg:col-span-2 bg-white p-8 shadow-sm">
              <h2
                className="text-2xl font-bold text-[#0f1f3d] mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Send Us a Message
              </h2>
              <p className="text-[#4a4a4a] text-sm mb-8">
                Fill out the form below and a member of our team will be in touch shortly.
              </p>

              {submitted ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3
                    className="text-xl font-bold text-[#0f1f3d] mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-[#4a4a4a] text-sm">
                    Thank you for reaching out. We will get back to you within 2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-[#0f1f3d] uppercase tracking-wide mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 bg-[#f8f5ef] text-[#2d2d2d] placeholder-gray-400 focus:outline-none focus:border-amber-500 text-sm"
                        placeholder="Jane"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0f1f3d] uppercase tracking-wide mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 border border-gray-300 bg-[#f8f5ef] text-[#2d2d2d] placeholder-gray-400 focus:outline-none focus:border-amber-500 text-sm"
                        placeholder="Smith"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f3d] uppercase tracking-wide mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 border border-gray-300 bg-[#f8f5ef] text-[#2d2d2d] placeholder-gray-400 focus:outline-none focus:border-amber-500 text-sm"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f3d] uppercase tracking-wide mb-2">
                      Subject *
                    </label>
                    <select
                      required
                      className="w-full px-4 py-3 border border-gray-300 bg-[#f8f5ef] text-[#2d2d2d] focus:outline-none focus:border-amber-500 text-sm"
                    >
                      <option value="">Select a subject</option>
                      <option>General Enquiry</option>
                      <option>Visitor Information</option>
                      <option>Group &amp; School Visits</option>
                      <option>Private Events</option>
                      <option>Press &amp; Media</option>
                      <option>Membership</option>
                      <option>Donations &amp; Philanthropy</option>
                      <option>Research &amp; Scholarly Access</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0f1f3d] uppercase tracking-wide mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 bg-[#f8f5ef] text-[#2d2d2d] placeholder-gray-400 focus:outline-none focus:border-amber-500 text-sm resize-none"
                      placeholder="How can we help you?"
                    />
                  </div>

                  <div className="flex items-start gap-3">
                    <input type="checkbox" id="newsletter" className="mt-1" />
                    <label htmlFor="newsletter" className="text-[#4a4a4a] text-sm">
                      Subscribe to our newsletter for exhibition news and event invitations
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center gap-2 bg-[#0f1f3d] hover:bg-amber-600 text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-200"
                  >
                    Send Message <ArrowRight size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-4" />
            <h2
              className="text-3xl font-bold text-[#0f1f3d] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Department Contacts
            </h2>
            <p className="text-[#4a4a4a] text-lg max-w-xl mx-auto">
              For specific enquiries, please contact the relevant department directly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { dept: "Visitor Services", email: "visit@athenaeum.org", phone: "+1 (212) 555-0101" },
              { dept: "Education & Programs", email: "education@athenaeum.org", phone: "+1 (212) 555-0102" },
              { dept: "Press & Media", email: "press@athenaeum.org", phone: "+1 (212) 555-0103" },
              { dept: "Private Events", email: "events@athenaeum.org", phone: "+1 (212) 555-0104" },
              { dept: "Membership", email: "membership@athenaeum.org", phone: "+1 (212) 555-0105" },
              { dept: "Research Library", email: "research@athenaeum.org", phone: "+1 (212) 555-0106" },
            ].map((dept) => (
              <div key={dept.dept} className="bg-[#f8f5ef] border border-gray-200 p-6 hover:border-amber-300 transition-colors duration-200">
                <h3
                  className="text-base font-bold text-[#0f1f3d] mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {dept.dept}
                </h3>
                <a href={"mailto:" + dept.email} className="flex items-center gap-2 text-[#4a4a4a] hover:text-amber-700 text-sm mb-2 transition-colors">
                  <Mail size={13} className="text-amber-600" />
                  {dept.email}
                </a>
                <a href={"tel:" + dept.phone.replace(/\s/g, "")} className="flex items-center gap-2 text-[#4a4a4a] hover:text-amber-700 text-sm transition-colors">
                  <Phone size={13} className="text-amber-600" />
                  {dept.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
