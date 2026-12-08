// ============================================
// 📌 BOOKING CALENDARS (Cal.com)
// Paste each Cal.com event link below.
// - consultOptions: free calls shown on the Contact page.
//   The first one is picked by default. Remove a line to hide it.
// - clientSessionUrl: for clients who already paid a deposit.
//   The "Pick a Session Time" button after checkout uses it.
// Leave consultOptions empty and the calendar section stays hidden.
// ============================================
export const consultOptions: { label: string; length: string; url: string }[] = [
  { label: "Quick Intro Call", length: "10 min", url: "https://cal.com/deity-tones-llc/10-min-meeting" },
  { label: "Project Consult", length: "30 min", url: "https://cal.com/deity-tones-llc/30min" },
]

export const clientSessionUrl: string = "https://cal.com/deity-tones-llc/client-session"

// Adds each provider's embed settings so the calendar matches the site's dark look
export const getEmbedUrl = (link: string) => {
  const url = new URL(link)

  if (url.hostname.endsWith("calendly.com")) {
    url.searchParams.set("hide_gdpr_banner", "1")
    url.searchParams.set("background_color", "111116")
    url.searchParams.set("text_color", "ffffff")
    url.searchParams.set("primary_color", "e5b868")
  } else if (url.hostname.endsWith("cal.com")) {
    url.searchParams.set("embed", "true")
    url.searchParams.set("theme", "dark")
    url.searchParams.set("layout", "month_view")
  }

  return url.toString()
}

// Booking link for a paid client, with their name and email filled in
export const sessionBookingUrl = (name?: string | null, email?: string | null) => {
  if (!clientSessionUrl) return ""
  const url = new URL(clientSessionUrl)
  if (name) url.searchParams.set("name", name)
  if (email) url.searchParams.set("email", email)
  return url.toString()
}
