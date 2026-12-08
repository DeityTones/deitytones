"use client"

import { useState } from "react"

import { consultOptions as CONSULT_OPTIONS, getEmbedUrl } from "@/data/booking"

// Calendar links live in src/data/booking.ts

export default function ConsultCalendar() {
  const [picked, setPicked] = useState(0)
  if (CONSULT_OPTIONS.length === 0) return null
  const current = CONSULT_OPTIONS[picked] ?? CONSULT_OPTIONS[0]

  return (
    <section id="consult" className="mb-16 scroll-mt-28">
      <div className="text-center mb-8">
        <p className="text-[#E5B868] text-sm font-semibold
                      tracking-widest uppercase mb-2">
          Consultation
        </p>
        <h2 className="text-4xl font-bold text-white mb-3">
          Book A Call
        </h2>
        <p className="text-white/60 text-lg max-w-xl mx-auto">
          Free video call, right in your browser. Pick a length, then an open time.
        </p>
      </div>

      {CONSULT_OPTIONS.length > 1 && (
        <div className="flex flex-wrap justify-center gap-3 mb-6" role="tablist" aria-label="Call length">
          {CONSULT_OPTIONS.map((opt, i) => (
            <button
              key={opt.url}
              type="button"
              role="tab"
              aria-selected={i === picked}
              onClick={() => setPicked(i)}
              className={
                i === picked
                  ? "px-6 py-2 rounded-full bg-[#E5B868] text-black font-bold"
                  : "px-6 py-2 rounded-full border border-[#E5B868]/50 text-[#E5B868] hover:bg-[#E5B868]/10"
              }
            >
              {opt.label} · {opt.length}
            </button>
          ))}
        </div>
      )}

      <div className="bg-black/40 backdrop-blur-md rounded-2xl
                      border border-[#E5B868]/20 overflow-hidden
                      shadow-2xl">
        <iframe
          key={current.url}
          src={getEmbedUrl(current.url)}
          title={`Book a ${current.length} ${current.label} with T The Pharaoh`}
          className="w-full h-[1050px] sm:h-[820px] lg:h-[720px]"
          loading="lazy"
        />
      </div>

      <p className="text-center text-white/40 text-sm mt-4">
        Calendar not loading?{" "}
        <a
          href={current.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#E5B868] hover:underline"
        >
          Open it in a new tab
        </a>
      </p>
    </section>
  )
}
