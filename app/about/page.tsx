import { staff } from "@/lib/data";
import TicketCTA from "@/components/TicketCTA";
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div>
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-24 bg-[#0f1f3d] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/museum-historic-building-facade.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Athenaeum Museum
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            About the Museum
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mb-6" />
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            For over 137 years, the Athenaeum Museum of Art and History has stood as a beacon of culture, scholarship, and inspiration in the heart of New York City.
          </p>
        </div>
      </section>

      {/* HISTORY */}
      <section className="py-24 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-6" />
              <h2
                className="text-3xl md:text-4xl font-bold text-[#0f1f3d] mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Our History
              </h2>
              <div className="space-y-4 text-[#4a4a4a] text-base leading-relaxed">
                <p>
                  The Athenaeum was founded in 1887 by a group of New York philanthropists and scholars who believed that access to art and history was essential to a thriving democracy. Opening its doors with a collection of just 412 objects, the museum welcomed 3,000 visitors in its first year.
                </p>
                <p>
                  By the turn of the century, the Athenaeum had grown into one of America&apos;s premier cultural institutions, with landmark acquisitions including the Harrington Collection of Greek antiquities and the Vandermeer bequest of Dutch Golden Age paintings. The iconic Beaux-Arts building, designed by architect Charles Farnsworth, was completed in 1902 and is now a designated New York City landmark.
                </p>
                <p>
                  Through two world wars, the Great Depression, and the cultural revolutions of the 20th century, the Athenaeum remained a constant source of inspiration and refuge. Today, with over 400,000 objects and more than 1.2 million annual visitors, it stands as one of the world&apos;s great encyclopedic museums.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://daily.jstor.org/wp-content/uploads/2023/01/the_boston_athenaeum_alt_1050x700.jpg"
                alt="Historic photograph of the Athenaeum"
                className="w-full h-96 object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-600 p-6 hidden md:block">
                <p className="text-white text-4xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>1887</p>
                <p className="text-white/80 text-xs uppercase tracking-widest">Founded</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="py-24 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-6" />
            <h2
              className="text-3xl md:text-4xl font-bold text-white mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Mission
            </h2>
            <blockquote
              className="text-2xl md:text-3xl text-white/90 leading-relaxed italic mb-8"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              &ldquo;To inspire curiosity, foster understanding, and celebrate the full breadth of human creativity and achievement — making the art and history of all cultures accessible to everyone.&rdquo;
            </blockquote>
            <p className="text-white/60 text-sm uppercase tracking-widest">
              Athenaeum Museum Mission Statement, 1887
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {[
              {
                title: "Collect",
                description: "We acquire, preserve, and care for objects of outstanding artistic, historical, and cultural significance for the benefit of present and future generations.",
              },
              {
                title: "Educate",
                description: "We create transformative learning experiences for visitors of all ages and backgrounds, from school children to doctoral researchers.",
              },
              {
                title: "Inspire",
                description: "We use the power of art and history to spark curiosity, build empathy, and encourage new ways of seeing and understanding our world.",
              },
            ].map((pillar) => (
              <div key={pillar.title} className="bg-white/5 border border-white/10 p-8 text-center">
                <h3
                  className="text-2xl font-bold text-amber-400 mb-4"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {pillar.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#0f1f3d] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Key Milestones
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-amber-200" />
            <div className="space-y-10">
              {[
                { year: "1887", event: "The Athenaeum opens its doors with 412 objects and 3,000 visitors in its first year." },
                { year: "1902", event: "The iconic Beaux-Arts building, designed by Charles Farnsworth, is completed and opens to the public." },
                { year: "1924", event: "The Harrington Collection of Greek antiquities — 2,400 objects — is donated, transforming the ancient world galleries." },
                { year: "1961", event: "The East Wing expansion doubles gallery space, adding the modern and contemporary art departments." },
                { year: "1998", event: "The museum launches one of the first online collection databases, making 50,000 records publicly accessible." },
                { year: "2015", event: "The Innovation Lab opens, establishing the museum as a leader in digital art and interactive experiences." },
                { year: "2024", event: "The Athenaeum celebrates 137 years, welcoming its 50 millionth visitor and launching a major capital campaign." },
              ].map((milestone) => (
                <div key={milestone.year} className="flex gap-8 items-start pl-4">
                  <div className="relative shrink-0">
                    <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center relative z-10">
                      <div className="w-3 h-3 rounded-full bg-white" />
                    </div>
                  </div>
                  <div className="pb-2">
                    <span
                      className="text-amber-700 font-bold text-lg"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {milestone.year}
                    </span>
                    <p className="text-[#4a4a4a] text-sm leading-relaxed mt-1">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STAFF */}
      <section className="py-24 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-4" />
            <h2
              className="text-3xl md:text-4xl font-bold text-[#0f1f3d] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Leadership
            </h2>
            <p className="text-[#4a4a4a] text-lg max-w-xl mx-auto">
              The Athenaeum is guided by a world-class team of scholars, curators, and cultural leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {staff.map((member) => (
              <div
                key={member.id}
                className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1f3d]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3
                    className="text-lg font-bold text-[#0f1f3d] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-amber-600 text-xs font-semibold uppercase tracking-widest mb-3">
                    {member.title}
                  </p>
                  <p className="text-[#4a4a4a] text-sm leading-relaxed line-clamp-4">
                    {member.bio}
                  </p>
                  <p className="text-[#4a4a4a]/60 text-xs mt-3 italic">{member.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="py-20 bg-[#0f1f3d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-6" />
              <h2
                className="text-3xl md:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Become a Member
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-6">
                Museum membership is the best way to support the Athenaeum and enjoy unlimited access to our world-class collections and exhibitions throughout the year.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Unlimited free admission for you and a guest",
                  "Exclusive members-only preview events",
                  "10% discount in the museum shop and restaurants",
                  "Priority booking for popular events and tours",
                  "Quarterly members magazine and e-newsletter",
                  "Reciprocal membership at 300+ museums worldwide",
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-white/60 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-medium px-6 py-3 uppercase tracking-widest text-sm transition-colors duration-200"
              >
                Join Today <ArrowRight size={14} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { tier: "Individual", price: "$85/year", perks: "Unlimited admission + 10% shop discount" },
                { tier: "Dual", price: "$140/year", perks: "Two members + all Individual benefits" },
                { tier: "Family", price: "$175/year", perks: "Two adults + children under 18" },
                { tier: "Patron", price: "$500/year", perks: "All benefits + exclusive Patron events" },
              ].map((tier) => (
                <div key={tier.tier} className="bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-colors duration-200">
                  <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-2">{tier.tier}</p>
                  <p
                    className="text-white text-2xl font-bold mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {tier.price}
                  </p>
                  <p className="text-white/50 text-xs leading-relaxed">{tier.perks}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TicketCTA />
    </div>
  );
}
