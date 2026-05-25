import { admissionPrices, hours } from "@/lib/data";
import TicketCTA from "@/components/TicketCTA";
import { MapPin, Phone, Mail, Clock, ArrowRight, Info } from 'lucide-react';

export default function VisitPage() {
  return (
    <div>
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-24 bg-[#0f1f3d] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/museum-entrance-exterior.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Athenaeum Museum
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Plan Your Visit
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mb-6" />
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            We look forward to welcoming you to the Athenaeum. Here is everything you need to know to make the most of your visit — from hours and admission to accessibility and getting here.
          </p>
        </div>
      </section>

      {/* HOURS & ADMISSION */}
      <section className="py-20 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="text-amber-600" size={28} />
                <h2
                  className="text-2xl font-bold text-[#0f1f3d]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Opening Hours
                </h2>
              </div>
              <div className="w-12 h-0.5 bg-amber-500 mb-6" />
              <table className="w-full">
                <tbody>
                  {hours.map((row) => {
                    const timeClass = row.time === "Closed"
                      ? "py-3 text-right text-sm font-semibold text-red-500"
                      : "py-3 text-right text-sm font-semibold text-amber-700";
                    return (
                      <tr key={row.day} className="border-b border-gray-100 last:border-0">
                        <td className="py-3 text-[#2d2d2d] font-medium text-sm">{row.day}</td>
                        <td className={timeClass}>{row.time}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="mt-6 p-4 bg-amber-50 border border-amber-200">
                <p className="text-amber-800 text-xs font-semibold uppercase tracking-wide mb-1">Late Night Fridays</p>
                <p className="text-amber-700 text-sm">
                  Every Friday the museum stays open until 9pm with special programming, live music in the atrium, and a cash bar in the Grand Hall.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <Info className="text-amber-600" size={28} />
                <h2
                  className="text-2xl font-bold text-[#0f1f3d]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Admission Prices
                </h2>
              </div>
              <div className="w-12 h-0.5 bg-amber-500 mb-6" />
              <table className="w-full">
                <tbody>
                  {admissionPrices.map((row) => {
                    const priceClass = row.price === "Free"
                      ? "py-3 text-right text-sm font-bold text-green-600"
                      : "py-3 text-right text-sm font-bold text-[#0f1f3d]";
                    return (
                      <tr key={row.category} className="border-b border-gray-100 last:border-0">
                        <td className="py-3 text-[#2d2d2d] text-sm">{row.category}</td>
                        <td className={priceClass}>{row.price}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="mt-6 p-4 bg-[#0f1f3d]/5 border border-[#0f1f3d]/10">
                <p className="text-[#0f1f3d] text-xs font-semibold uppercase tracking-wide mb-1">Temporary Exhibitions</p>
                <p className="text-[#4a4a4a] text-sm">
                  Some temporary exhibitions may require an additional ticket. Check individual exhibition pages for details.
                </p>
              </div>
              <a
                href="#tickets"
                className="mt-6 w-full block text-center bg-amber-600 hover:bg-amber-700 text-white font-medium py-3 uppercase tracking-widest text-sm transition-colors duration-200"
              >
                Buy Tickets Online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* GETTING HERE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#0f1f3d] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Getting Here
            </h2>
            <p className="text-[#4a4a4a] text-lg max-w-xl mx-auto">
              The Athenaeum is conveniently located in the heart of Manhattan, easily accessible by public transit, car, or on foot.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="bg-[#f8f5ef] p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-[#0f1f3d] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>By Subway</h3>
              <ul className="space-y-2 text-[#4a4a4a] text-sm">
                <li><span className="text-amber-600 font-bold">4, 5, 6</span> to Museum Blvd Station (2 min walk)</li>
                <li><span className="text-amber-600 font-bold">B, C</span> to Central Park West (5 min walk)</li>
                <li><span className="text-amber-600 font-bold">N, Q, R</span> to Fifth Avenue (8 min walk)</li>
              </ul>
            </div>
            <div className="bg-[#f8f5ef] p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-[#0f1f3d] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>By Bus</h3>
              <ul className="space-y-2 text-[#4a4a4a] text-sm">
                <li><span className="text-amber-600 font-bold">M1, M2, M3, M4</span> stop directly in front of the museum</li>
                <li><span className="text-amber-600 font-bold">M79, M86</span> crosstown buses connect to all subway lines</li>
              </ul>
            </div>
            <div className="bg-[#f8f5ef] p-6 border border-gray-200">
              <h3 className="text-lg font-bold text-[#0f1f3d] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>By Car</h3>
              <ul className="space-y-2 text-[#4a4a4a] text-sm">
                <li>On-site parking garage: $25 for up to 4 hours</li>
                <li>Valet parking available on weekends</li>
                <li>Accessible parking spaces at the main entrance</li>
              </ul>
            </div>
          </div>

          <div className="w-full h-96 bg-gray-200 overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.9!2d-73.9632!3d40.7794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f4b00f7a09%3A0x5e9b0f5e5e5e5e5e!2sThe%20Metropolitan%20Museum%20of%20Art!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Athenaeum Museum Location"
            />
          </div>
        </div>
      </section>

      {/* ACCESSIBILITY & AMENITIES */}
      <section className="py-20 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Accessibility &amp; Amenities
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              We are committed to making the Athenaeum welcoming and accessible to all visitors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Accessibility",
                items: ["Wheelchair accessible throughout", "Elevator access to all floors", "Audio guides available", "Large-print gallery guides"],
              },
              {
                title: "Dining",
                items: ["The Atrium Cafe (Level 1)", "The Grand Restaurant (Level 2)", "Museum Shop Espresso Bar", "Picnic area in the sculpture garden"],
              },
              {
                title: "Facilities",
                items: ["Coat and bag check", "Lockers available", "Baby changing facilities", "First aid station on Level 1"],
              },
              {
                title: "Services",
                items: ["Audio guides in 12 languages", "Guided tours daily at 11am and 2pm", "Free Wi-Fi throughout", "Photography permitted (no flash)"],
              },
            ].map((amenity) => (
              <div key={amenity.title} className="bg-white/5 border border-white/10 p-6">
                <h3
                  className="text-lg font-bold text-amber-400 mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {amenity.title}
                </h3>
                <ul className="space-y-2">
                  {amenity.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-white/60 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT QUICK */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3
                className="text-2xl font-bold text-[#0f1f3d] mb-2"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Have Questions?
              </h3>
              <p className="text-[#4a4a4a]">Our visitor services team is happy to help.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6">
              <a href="tel:+12125550100" className="flex items-center gap-3 text-[#4a4a4a] hover:text-amber-700 transition-colors">
                <Phone size={20} className="text-amber-600" />
                <span className="text-sm font-medium">+1 (212) 555-0100</span>
              </a>
              <a href="mailto:visit@athenaeum.org" className="flex items-center gap-3 text-[#4a4a4a] hover:text-amber-700 transition-colors">
                <Mail size={20} className="text-amber-600" />
                <span className="text-sm font-medium">visit@athenaeum.org</span>
              </a>
              <a href="/contact" className="flex items-center gap-2 bg-[#0f1f3d] hover:bg-amber-600 text-white font-medium px-5 py-2.5 text-sm uppercase tracking-wide transition-colors duration-200">
                Contact Us <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <TicketCTA />
    </div>
  );
}
