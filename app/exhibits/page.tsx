"use client";

import { useState } from "react";
import { exhibits } from "@/lib/data";
import TicketCTA from "@/components/TicketCTA";
import { ArrowRight } from 'lucide-react';

export default function ExhibitsPage() {
  const [filter, setFilter] = useState<"all" | "permanent" | "temporary">("all");

  const filtered = filter === "all" ? exhibits : exhibits.filter((e) => e.category === filter);

  return (
    <div>
      {/* PAGE HEADER */}
      <section className="relative pt-40 pb-24 bg-[#0f1f3d] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('/images/museum-gallery-corridor.jpg')" }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4">
            Athenaeum Museum
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Exhibitions
          </h1>
          <div className="w-16 h-0.5 bg-amber-500 mb-6" />
          <p className="text-white/70 text-xl max-w-2xl leading-relaxed">
            From the ancient world to the digital frontier, our exhibitions span the full breadth of human creativity and achievement. Explore permanent galleries and special temporary shows curated by world-leading experts.
          </p>
        </div>
      </section>

      {/* FILTER TABS */}
      <section className="bg-white border-b border-gray-200 sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-0">
            {(["all", "permanent", "temporary"] as const).map((tab) => {
              const isActive = filter === tab;
              const label = tab === "all" ? "All Exhibitions" : tab === "permanent" ? "Permanent Collection" : "Temporary Exhibitions";
              return (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={
                    isActive
                      ? "px-6 py-4 text-sm font-semibold uppercase tracking-wide border-b-2 border-amber-600 text-amber-700 transition-colors duration-200"
                      : "px-6 py-4 text-sm font-medium uppercase tracking-wide border-b-2 border-transparent text-[#4a4a4a] hover:text-amber-600 transition-colors duration-200"
                  }
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* EXHIBITS GRID */}
      <section className="py-20 bg-[#f8f5ef]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[#4a4a4a] text-sm mb-8">
            Showing <span className="font-semibold text-[#0f1f3d]">{filtered.length}</span> exhibition{filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((exhibit) => {
              const badgeClass = exhibit.category === "permanent"
                ? "bg-[#0f1f3d] text-amber-400"
                : "bg-amber-600 text-white";
              return (
                <div
                  key={exhibit.id}
                  className="group bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative overflow-hidden h-72">
                    <img
                      src={exhibit.image}
                      alt={exhibit.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 left-4">
                      <span className={"text-xs font-semibold px-3 py-1 uppercase tracking-wide " + badgeClass}>
                        {exhibit.badge}
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <p className="text-amber-600 text-xs font-semibold uppercase tracking-widest mb-2">
                      {exhibit.gallery}
                    </p>
                    <h2
                      className="text-xl font-bold text-[#0f1f3d] mb-3 leading-snug"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {exhibit.title}
                    </h2>
                    <p className="text-[#4a4a4a] text-sm leading-relaxed mb-5">
                      {exhibit.description}
                    </p>
                    <div className="flex items-center justify-between pt-5 border-t border-gray-100">
                      <span className="text-xs text-[#4a4a4a]/70 font-medium">{exhibit.duration}</span>
                      <button className="text-amber-600 hover:text-amber-700 text-xs font-semibold uppercase tracking-wide flex items-center gap-1 transition-colors">
                        Learn More <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SCHOOL & GROUP VISITS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-16 h-0.5 bg-amber-500 mb-6" />
              <h2
                className="text-3xl md:text-4xl font-bold text-[#0f1f3d] mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                School &amp; Group Visits
              </h2>
              <p className="text-[#4a4a4a] text-lg leading-relaxed mb-6">
                The Athenaeum offers specially designed educational programs for school groups of all ages. Our expert educators create immersive, curriculum-aligned experiences that bring history and art to life for young visitors.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Guided tours tailored to curriculum standards",
                  "Hands-on workshops in our Education Center",
                  "Pre-visit and post-visit classroom resources",
                  "Discounted group admission rates",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[#4a4a4a] text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#0f1f3d] hover:bg-[#1a3260] text-white font-medium px-6 py-3 uppercase tracking-widest text-sm transition-colors duration-200"
              >
                Book a Group Visit <ArrowRight size={14} />
              </a>
            </div>
            <div className="relative h-80 overflow-hidden">
              <img
                src="https://fristartmuseum.org/wp-content/uploads/Southern-Modern-tour-2.jpg"
                alt="School group visiting the museum"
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
