import { events } from "@/lib/data";
import TicketCTA from "@/components/TicketCTA";
import { Calendar, Clock, ArrowRight } from 'lucide-react';

export default function EventsPage() {
  return (
    <div>
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-24 bg-[#0f1f3d] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/museum-evening-event-gala.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Athenaeum Museum
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Events &amp; Programs
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mb-6" />
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Enrich your experience with our dynamic calendar of events — from intimate curator evenings and family workshops to major symposia and members-only previews. There is always something extraordinary happening at the Athenaeum.
          </p>
        </div>
      </section>

      {/* EVENT TYPE LEGEND */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-[#4a4a4a] text-xs font-semibold uppercase tracking-wide mr-2">Filter by type:</span>
            {["All", "Special Event", "Family Program", "Lecture", "Members Only", "Tour", "Symposium"].map((type) => (
              <span
                key={type}
                className="px-3 py-1.5 bg-[#f8f5ef] border border-gray-200 text-[#4a4a4a] text-xs font-medium uppercase tracking-wide cursor-pointer hover:border-amber-400 hover:text-amber-700 transition-colors"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EVENTS LIST */}
      <section className="py-20 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {events.map((event) => (
              <div
                key={event.id}
                className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row"
              >
                <div className="relative overflow-hidden md:w-72 h-56 md:h-auto shrink-0">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-[#0f1f3d] text-amber-400 text-xs font-semibold px-3 py-1 uppercase tracking-wide">
                    {event.type}
                  </div>
                </div>
                <div className="flex flex-col justify-between p-8 flex-1">
                  <div>
                    <h2
                      className="text-2xl font-bold text-[#0f1f3d] mb-4 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {event.title}
                    </h2>
                    <div className="flex flex-wrap gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                        <Calendar size={15} className="text-amber-600" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#4a4a4a]">
                        <Clock size={15} className="text-amber-600" />
                        <span>{event.time}</span>
                      </div>
                    </div>
                    <p className="text-[#4a4a4a] text-base leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
                    <div>
                      <span className="text-xs text-[#4a4a4a]/60 uppercase tracking-wide">Admission</span>
                      <p className="text-amber-700 font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                        {event.price}
                      </p>
                    </div>
                    <a
                      href="/visit"
                      className="flex items-center gap-2 bg-[#0f1f3d] hover:bg-amber-600 text-white font-medium px-6 py-3 uppercase tracking-wide text-sm transition-colors duration-200"
                    >
                      Register Now <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRIVATE EVENTS */}
      <section className="py-20 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-6" />
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Host Your Event at the Athenaeum
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Imagine hosting your corporate gala, wedding reception, or private dinner surrounded by masterpieces in our stunning Beaux-Arts galleries. The Athenaeum offers unparalleled event spaces for unforgettable occasions.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Grand Hall capacity: up to 500 guests",
                  "Intimate gallery spaces for 20–80 guests",
                  "Full catering and event planning services",
                  "After-hours exclusive access to the collection",
                  "Dedicated events coordinator assigned to your event",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/60 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-medium px-6 py-3 uppercase tracking-widest text-sm transition-colors duration-200"
              >
                Enquire About Private Events <ArrowRight size={14} />
              </a>
            </div>
            <div className="relative h-80 overflow-hidden">
              <img
                src="https://thegrandhallkc.com/wp-content/uploads/2022/07/grandhall-corporate-events.jpg"
                alt="Private event in the Grand Hall"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-4 border-amber-500/20" />
            </div>
          </div>
        </div>
      </section>

      <TicketCTA />
    </div>
  );
}
