import Link from "next/link";
import { exhibits, events } from "@/lib/data";
import TicketCTA from "@/components/TicketCTA";
import { Calendar, Clock, MapPin, ArrowRight, Star } from 'lucide-react';

export default function HomePage() {
  const featuredExhibits = exhibits.slice(0, 3);
  const upcomingEvents = events.slice(0, 3);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/museum-grand-hall-interior.jpg')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1f3d]/80 via-[#0f1f3d]/60 to-[#0f1f3d]/90" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-6">
            Est. 1887 &nbsp;&middot;&nbsp; New York City
          </p>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Where History
            <br />
            <em className="text-amber-400 not-italic">Comes Alive</em>
          </h1>
          <p className="text-white/75 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover five millennia of human creativity across 120 galleries. From ancient civilizations to cutting-edge digital art, the Athenaeum holds over 400,000 objects that tell the story of our world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/exhibits"
              className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-200"
            >
              Explore Exhibits
            </Link>
            <Link
              href="/visit"
              className="border border-white/50 text-white hover:border-amber-400 hover:text-amber-400 font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-200"
            >
              Plan Your Visit
            </Link>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>400K+</div>
              <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Objects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>120</div>
              <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Galleries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>137</div>
              <div className="text-white/50 text-xs tracking-widest uppercase mt-1">Years</div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EXHIBITS */}
      <section className="py-24 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-4" />
              <h2
                className="text-4xl md:text-5xl font-bold text-[#0f1f3d] mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Featured Exhibitions
              </h2>
              <p className="text-[#4a4a4a] text-lg max-w-xl">
                Immerse yourself in extraordinary worlds across our curated selection of permanent and temporary exhibitions.
              </p>
            </div>
            <Link
              href="/exhibits"
              className="mt-6 md:mt-0 flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium text-sm uppercase tracking-wide transition-colors"
            >
              View All Exhibits <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredExhibits.map((exhibit) => {
              const badgeClass = exhibit.category === "permanent"
                ? "bg-[#0f1f3d] text-amber-400"
                : "bg-amber-600 text-white";
              return (
                <div
                  key={exhibit.id}
                  className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden h-64">
                    <img
                      src={exhibit.image}
                      alt={exhibit.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={"text-xs font-semibold px-3 py-1 uppercase tracking-wide " + badgeClass}>
                        {exhibit.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-amber-600 text-xs font-semibold uppercase tracking-widest mb-2">
                      {exhibit.gallery}
                    </p>
                    <h3
                      className="text-xl font-bold text-[#0f1f3d] mb-3 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {exhibit.title}
                    </h3>
                    <p className="text-[#4a4a4a] text-sm leading-relaxed mb-4 line-clamp-3">
                      {exhibit.description}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                      <span className="text-xs text-[#4a4a4a]/70">{exhibit.duration}</span>
                      <Link
                        href="/exhibits"
                        className="text-amber-600 hover:text-amber-700 text-xs font-semibold uppercase tracking-wide flex items-center gap-1 transition-colors"
                      >
                        Learn More <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BANNER */}
      <section className="py-16 bg-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Star className="text-white/80 shrink-0" size={32} />
              <div>
                <p className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Renaissance Masters: Light &amp; Shadow
                </p>
                <p className="text-white/80 text-sm">Now on view — 47 masterworks from the Vatican Museums. Through March 15, 2025.</p>
              </div>
            </div>
            <Link
              href="/exhibits"
              className="shrink-0 bg-white text-amber-700 hover:bg-amber-50 font-semibold px-6 py-3 text-sm uppercase tracking-wide transition-colors duration-200"
            >
              See the Exhibition
            </Link>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-4" />
              <h2
                className="text-4xl md:text-5xl font-bold text-[#0f1f3d] mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Upcoming Events
              </h2>
              <p className="text-[#4a4a4a] text-lg max-w-xl">
                From curator-led tours to family workshops and symposia, there is always something extraordinary happening at the Athenaeum.
              </p>
            </div>
            <Link
              href="/events"
              className="mt-6 md:mt-0 flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium text-sm uppercase tracking-wide transition-colors"
            >
              All Events <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="group border border-gray-100 hover:border-amber-200 bg-[#f8f5ef] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#0f1f3d] text-amber-400 text-xs font-semibold px-3 py-1 uppercase tracking-wide">
                    {event.type}
                  </div>
                </div>
                <div className="p-6">
                  <h3
                    className="text-lg font-bold text-[#0f1f3d] mb-3 leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {event.title}
                  </h3>
                  <div className="flex flex-col gap-1.5 mb-4">
                    <div className="flex items-center gap-2 text-xs text-[#4a4a4a]">
                      <Calendar size={13} className="text-amber-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#4a4a4a]">
                      <Clock size={13} className="text-amber-600" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                  <p className="text-[#4a4a4a] text-sm leading-relaxed line-clamp-2 mb-4">
                    {event.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-amber-700 font-semibold text-sm">{event.price}</span>
                    <Link
                      href="/events"
                      className="text-amber-600 hover:text-amber-700 text-xs font-semibold uppercase tracking-wide flex items-center gap-1 transition-colors"
                    >
                      Details <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VISITOR INFO HIGHLIGHTS */}
      <section className="py-24 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-4" />
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Plan Your Visit
            </h2>
            <p className="text-white/60 text-lg max-w-xl mx-auto">
              Everything you need to know before you arrive at the Athenaeum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/5 border border-white/10 p-8 text-center hover:bg-white/10 transition-colors duration-200">
              <Clock className="text-amber-400 mx-auto mb-4" size={36} />
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Hours</h3>
              <ul className="text-white/60 text-sm space-y-1.5">
                <li>Tue &ndash; Thu: 10am &ndash; 5pm</li>
                <li>Friday: 10am &ndash; 9pm</li>
                <li>Saturday: 9am &ndash; 6pm</li>
                <li>Sunday: 11am &ndash; 5pm</li>
                <li className="text-white/40">Monday: Closed</li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 text-center hover:bg-white/10 transition-colors duration-200">
              <Star className="text-amber-400 mx-auto mb-4" size={36} />
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Admission</h3>
              <ul className="text-white/60 text-sm space-y-1.5">
                <li>Adults: <span className="text-white">$22</span></li>
                <li>Seniors (65+): <span className="text-white">$18</span></li>
                <li>Students: <span className="text-white">$14</span></li>
                <li>Children (6&ndash;17): <span className="text-white">$10</span></li>
                <li>Under 6 &amp; Members: <span className="text-amber-400">Free</span></li>
              </ul>
            </div>

            <div className="bg-white/5 border border-white/10 p-8 text-center hover:bg-white/10 transition-colors duration-200">
              <MapPin className="text-amber-400 mx-auto mb-4" size={36} />
              <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>Location</h3>
              <p className="text-white/60 text-sm mb-3">
                1200 Museum Boulevard<br />New York, NY 10001
              </p>
              <p className="text-white/60 text-sm">
                Subway: Lines 4, 5, 6<br />
                Parking available on-site<br />
                Fully accessible
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/visit"
              className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-200 inline-block"
            >
              Full Visitor Information
            </Link>
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-24 bg-[#f8f5ef]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-6" />
          <h2
            className="text-3xl md:text-4xl font-bold text-[#0f1f3d] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Stay Connected
          </h2>
          <p className="text-[#4a4a4a] text-lg mb-8">
            Subscribe to our newsletter for exhibition previews, event invitations, and exclusive member offers delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 border border-gray-300 bg-white text-[#2d2d2d] placeholder-gray-400 focus:outline-none focus:border-amber-500 text-sm"
            />
            <button
              type="submit"
              className="bg-[#0f1f3d] hover:bg-[#1a3260] text-white font-medium px-6 py-3 uppercase tracking-widest text-sm transition-colors duration-200 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-[#4a4a4a]/50 text-xs mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>

      <TicketCTA />
    </div>
  );
}
