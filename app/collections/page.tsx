import { collections } from "@/lib/data";
import TicketCTA from "@/components/TicketCTA";
import { Search } from 'lucide-react';

export default function CollectionsPage() {
  const categories = Array.from(new Set(collections.map((c) => c.category)));

  return (
    <div>
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-24 bg-[#0f1f3d] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/museum-collection-storage-artifacts.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Athenaeum Museum
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The Collection
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mb-6" />
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            Over 400,000 objects spanning five millennia and six continents. Our permanent collection represents the pinnacle of human artistic and cultural achievement, from prehistoric tools to contemporary digital works.
          </p>
        </div>
      </section>

      {/* COLLECTION STATS */}
      <section className="py-12 bg-amber-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "400,000+", label: "Objects" },
              { value: "5,000+", label: "Years of History" },
              { value: "6", label: "Continents Represented" },
              { value: "120", label: "Galleries" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-3xl font-bold text-white mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-white/70 text-xs uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEARCH BAR */}
      <section className="py-10 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-lg">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search the collection..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 bg-[#f8f5ef] text-[#2d2d2d] placeholder-gray-400 focus:outline-none focus:border-amber-500 text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="px-3 py-1.5 bg-[#f8f5ef] border border-gray-200 text-[#4a4a4a] text-xs font-medium uppercase tracking-wide cursor-pointer hover:border-amber-400 hover:text-amber-700 transition-colors"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COLLECTION GRID */}
      <section className="py-20 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {collections.map((item) => (
              <div
                key={item.id}
                className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f3d]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-xs font-medium leading-relaxed">
                      {item.medium}
                    </p>
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-amber-600 text-xs font-semibold uppercase tracking-widest">
                    {item.category}
                  </span>
                  <h3
                    className="text-base font-bold text-[#0f1f3d] mt-1 mb-2 leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs text-[#4a4a4a]/70">
                    <span>{item.period}</span>
                    <span>{item.origin}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESEARCH ACCESS */}
      <section className="py-20 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-6" />
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Research &amp; Scholarly Access
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                The Athenaeum&apos;s research library and study rooms provide scholars, students, and researchers with access to our full collection archives, conservation records, and rare manuscript holdings.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Online collection database with 200,000+ digitized records",
                  "Study room appointments for object examination",
                  "Conservation and provenance research support",
                  "Fellowship and residency programs for researchers",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/60 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className="inline-block bg-amber-600 hover:bg-amber-700 text-white font-medium px-6 py-3 uppercase tracking-widest text-sm transition-colors duration-200"
              >
                Contact Research Services
              </a>
            </div>
            <div className="bg-white/5 border border-white/10 p-8">
              <h3
                className="text-xl font-bold text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Collection Highlights by Department
              </h3>
              <ul className="space-y-4">
                {[
                  { dept: "Ancient Egypt & Near East", count: "12,400 objects" },
                  { dept: "European Paintings", count: "8,200 objects" },
                  { dept: "Classical Antiquity", count: "15,600 objects" },
                  { dept: "Asian Art", count: "22,000 objects" },
                  { dept: "Prints & Drawings", count: "45,000 objects" },
                  { dept: "Contemporary & Digital", count: "3,800 objects" },
                ].map((dept) => (
                  <li key={dept.dept} className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="text-white/70 text-sm">{dept.dept}</span>
                    <span className="text-amber-400 text-sm font-semibold">{dept.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TicketCTA />
    </div>
  );
}
