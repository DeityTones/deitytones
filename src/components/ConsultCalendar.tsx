"use client"

import { useEffect, useState } from "react"
import Cal, { getCalApi } from "@calcom/embed-react"
import { consultOptions as CONSULT_OPTIONS, calLinkFrom } from "@/data/booking"

// Calendar links live in src/data/booking.ts
// Uses Cal.com's official embed, so the calendar resizes itself
// and we hear back when a booking goes through.

const NAMESPACE = "consult"

type Booked = { title?: string; startTime?: string }

const formatTime = (iso?: string) => {
  if (!iso) return ""
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ""
  return d.toLocaleString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  })
}

export default function ConsultCalendar() {
  const [picked, setPicked] = useState(0)
  const [booked, setBooked] = useState<Booked | null>(null)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const cal = await getCalApi({ namespace: NAMESPACE })
      if (cancelled) return
      cal("ui", {
        theme: "dark",
        layout: "month_view",
        cssVarsPerTheme: {
          light: { "cal-brand": "#E5B868" },
          dark: { "cal-brand": "#E5B868" },
        },
      })
      cal("on", {
        action: "bookingSuccessfulV2",
        callback: (e) => {
          const data = e.detail.data as Booked
          setBooked({ title: data.title, startTime: data.startTime })
          document.getElementById("consult")?.scrollIntoView({ behavior: "smooth" })
        },
      })
    })()
    return () => {
      cancelled = true
    }
  }, [])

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

      {booked ? (
        <div role="status" className="max-w-2xl mx-auto bg-black/60 backdrop-blur-md rounded-2xl
                        border border-[#E5B868]/50 p-10 text-center shadow-2xl">
          <p className="text-[#E5B868] text-sm font-semibold tracking-widest uppercase mb-3">
            Booking Confirmed
          </p>
          <h3 className="text-3xl font-bold text-white mb-4">You&apos;re booked!</h3>
          {formatTime(booked.startTime) && (
            <p className="text-white text-lg mb-2">{formatTime(booked.startTime)}</p>
          )}
          <p className="text-white/70 mb-8">
            A confirmation email with your video call link is on its way. Can&apos;t find it? Check your spam folder.
          </p>
          <button
            type="button"
            onClick={() => setBooked(null)}
            className="px-8 py-3 rounded-full border border-[#E5B868]/50 text-[#E5B868] font-bold hover:bg-[#E5B868]/10"
          >
            Book another time
          </button>
        </div>
      ) : (
        <>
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

          <div className="bg-black/60 backdrop-blur-md rounded-2xl
                          border border-[#E5B868]/20 overflow-hidden
                          shadow-2xl min-h-[500px]">
            <Cal
              key={current.url}
              namespace={NAMESPACE}
              calLink={calLinkFrom(current.url)}
              style={{ width: "100%", height: "100%", overflow: "auto" }}
              config={{ layout: "month_view", theme: "dark" }}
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
        </>
      )}
    </section>
  )
}
