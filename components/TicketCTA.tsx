"use client";

import Link from "next/link";

export default function TicketCTA() {
  return (
    <section className="bg-[#0f1f3d] py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-0.5 bg-amber-500 mx-auto mb-6" />
        <h2
          className="text-3xl md:text-4xl font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Plan Your Visit Today
        </h2>
        <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
          Secure your tickets in advance and enjoy seamless entry to the world&apos;s most captivating collections and exhibitions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/visit"
            className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-200"
          >
            Buy Tickets
          </Link>
          <Link
            href="/exhibits"
            className="border border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-white font-medium px-8 py-4 uppercase tracking-widest text-sm transition-colors duration-200"
          >
            Explore Exhibits
          </Link>
        </div>
        <p className="text-white/40 text-xs mt-6 tracking-wide">
          Members enjoy free admission year-round. <Link href="/about" className="text-amber-400 hover:underline">Learn about membership</Link>
        </p>
      </div>
    </section>
  );
}
