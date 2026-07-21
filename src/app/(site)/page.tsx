import Image from "next/image"
import Link from "next/link"
import { getSettings, getServices, getFeatures } from "@/lib/data"
import ServiceCard from "@/components/ServiceCard"

export default async function HomePage() {
  const [settings, allServices, whyFeatures, highlights] = await Promise.all([
    getSettings(),
    getServices(),
    getFeatures("why_choose_us"),
    getFeatures("highlights"),
  ])

  const previewServices = allServices.filter((s) => !s.isVisitFee).slice(0, 4)

  return (
    <div className="pb-16 md:pb-0">
      {/* ── Hero ── */}
      <section className="relative min-h-screen bg-gradient-to-br from-forest via-sage to-forest flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-10 w-64 h-64 rounded-full border border-gold" />
          <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full border border-gold" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-gold" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-3xl">
          {/* Logo circle */}
          <div className="relative w-36 h-36 rounded-full overflow-hidden border-4 border-gold shadow-2xl">
            <Image src="/logo.jpg" alt="Ayurvedic Massage Logo" fill className="object-cover" />
          </div>

          {/* Gold decorative line */}
          <div className="flex items-center gap-4 w-full max-w-sm">
            <div className="flex-1 h-px bg-gold/60" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-inter">Est. 2018</span>
            <div className="flex-1 h-px bg-gold/60" />
          </div>

          {/* Title */}
          <h1 className="font-cormorant text-7xl md:text-8xl font-bold italic text-gold leading-none">
            AYURVEDIC
          </h1>
          <p className="font-inter text-cream tracking-[0.4em] text-sm md:text-base uppercase -mt-4">
            MASSAGE THERAPISTS
          </p>

          {/* Tagline */}
          <p className="text-gold font-cormorant text-2xl italic mt-2">
            {settings?.tagline ?? "Relax · Rejuvenate · Refresh"}
          </p>

          {/* Hero text */}
          <p className="text-cream/80 font-inter text-sm md:text-base max-w-xl leading-relaxed">
            {settings?.heroText}
          </p>

          {/* Service areas badges */}
          <div className="flex flex-wrap gap-3 justify-center">
            {settings?.serviceAreas.split("|").map((area) => (
              <span
                key={area}
                className="text-xs border border-gold/50 text-gold px-4 py-1.5 rounded-full font-inter tracking-wide"
              >
                {area.trim()}
              </span>
            ))}
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap gap-3 justify-center mt-2">
            {highlights.map((h) => (
              <span key={h.id} className="text-xs text-cream/70 font-inter">
                ✦ {h.label}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link href="/contact" className="btn-gold">
              Book Appointment
            </Link>
            <Link href="/services" className="btn-outline-gold">
              View Services
            </Link>
          </div>
        </div>

        {/* Gold lotus at bottom */}
        <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-8 gap-2">
          <svg className="w-10 h-10 text-gold/60" viewBox="0 0 100 100" fill="currentColor">
            <ellipse cx="50" cy="70" rx="8" ry="25" transform="rotate(-30 50 70)" />
            <ellipse cx="50" cy="70" rx="8" ry="25" transform="rotate(30 50 70)" />
            <ellipse cx="50" cy="60" rx="8" ry="28" />
            <ellipse cx="50" cy="70" rx="8" ry="25" transform="rotate(-60 50 70)" />
            <ellipse cx="50" cy="70" rx="8" ry="25" transform="rotate(60 50 70)" />
            <circle cx="50" cy="55" r="8" />
          </svg>
          <svg className="w-5 h-5 text-cream/40 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── About Us ── */}
      <section className="bg-lightcream py-20 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold font-inter text-xs tracking-[0.3em] uppercase mb-3">Our Story</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-forest mb-2">About Us</h2>
            <div className="w-16 h-0.5 bg-gold mb-6" />
            <p className="text-gray-600 font-inter text-sm leading-relaxed mb-4">
              Since 2018, Ayurvedic Massage Therapists has been dedicated to bringing the
              ancient healing traditions of Ayurveda to modern life. Our team of experienced,
              certified female therapists blends time-honoured techniques with genuine care to
              help every client relax, rejuvenate and restore balance.
            </p>
            <p className="text-gray-600 font-inter text-sm leading-relaxed">
              Every session is tailored to your individual needs, performed with authentic oils
              and methods, and delivered with the highest standards of hygiene and
              professionalism — at our clinic, your home, or your hotel.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {[
              { value: "6+", label: "Years of Experience" },
              { value: "1000+", label: "Happy Clients" },
              { value: "100%", label: "Female Therapists" },
              { value: "5★", label: "Client Rated" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-white rounded-2xl p-6 text-center border border-gold/10 shadow-sm"
              >
                <p className="font-cormorant text-4xl font-bold text-forest">{stat.value}</p>
                <p className="text-gray-500 font-inter text-xs mt-2 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="bg-cream py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold font-inter text-xs tracking-[0.3em] uppercase mb-3">Our Promise</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-forest">Why Choose Us</h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyFeatures.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm border border-gold/10 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="font-inter text-sm font-semibold text-forest">{feature.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services Preview ── */}
      <section className="bg-lightcream py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold font-inter text-xs tracking-[0.3em] uppercase mb-3">Treatments</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-forest">Our Services</h2>
            <div className="gold-divider max-w-xs mx-auto" />
            <p className="text-gray-500 font-inter text-sm max-w-md mx-auto">
              Traditional Ayurvedic therapies tailored to restore balance and vitality
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
            {previewServices.map((service) => (
              <ServiceCard
                key={service.id}
                name={service.name}
                duration={service.duration}
                price={service.price}
                isVisitFee={service.isVisitFee}
              />
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="btn-outline-gold inline-flex items-center gap-2">
              View All Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-cream py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-gold font-inter text-xs tracking-[0.3em] uppercase mb-3">Testimonials</p>
            <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-forest">What Our Clients Say</h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Priya S.",
                text: "Absolutely wonderful experience. The therapist was professional, gentle and truly understood what my body needed. I left feeling completely rejuvenated.",
              },
              {
                name: "Anjali M.",
                text: "Booked a home visit and it was so convenient. Clean, hygienic and relaxing — exactly what a stressful week called for. Highly recommend!",
              },
              {
                name: "Sneha R.",
                text: "The best Ayurvedic massage I've had in the city. Authentic techniques, warm hospitality, and a calming atmosphere throughout the session.",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gold/10 flex flex-col gap-4"
              >
                <div className="flex gap-1 text-gold text-sm">
                  {"★★★★★"}
                </div>
                <p className="text-gray-600 font-inter text-sm leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 mt-auto pt-2 border-t border-gold/10">
                  <div className="w-10 h-10 rounded-full bg-forest flex items-center justify-center text-gold font-cormorant font-bold flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-inter text-sm font-semibold text-forest">{t.name}</p>
                    <p className="text-xs text-gray-400 font-inter">Verified Client</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-forest py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-4 justify-center mb-6">
            <div className="flex-1 h-px bg-gold/40" />
            <span className="text-gold text-2xl">✦</span>
            <div className="flex-1 h-px bg-gold/40" />
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl font-bold text-cream mb-4">
            BOOK YOUR APPOINTMENT TODAY
          </h2>
          <p className="text-cream/70 font-inter text-sm mb-6">
            Experience the healing power of authentic Ayurvedic massage
          </p>
          <a
            href={`tel:${settings?.phone1?.replace(/\s/g, "")}`}
            className="text-gold font-cormorant text-3xl font-bold mb-8 block hover:text-amber-300 transition-colors"
          >
            {settings?.phone1}
          </a>
          <Link href="/contact" className="btn-gold">
            Book Now
          </Link>
        </div>
      </section>

      {/* ── Service Info Cards ── */}
      <section className="bg-cream py-20 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Location */}
          <div className="bg-white rounded-2xl p-8 border-2 border-gold/20 hover:border-gold transition-colors shadow-sm">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center">
                <svg className="w-6 h-6 text-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </div>
              <h3 className="font-cormorant text-2xl font-bold text-forest">Service Areas</h3>
            </div>
            <div className="h-px bg-gold/20 mb-5" />
            <div className="space-y-3">
              {settings?.serviceAreas.split("|").map((area) => (
                <div key={area} className="flex items-center gap-3 text-gray-600 font-inter">
                  <span className="text-gold">◆</span>
                  <span className="font-semibold">{area.trim()}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-gold/10">
                <p className="text-sm text-gray-500 font-inter">Home &amp; Hotel visits available</p>
                <p className="text-sm text-forest font-semibold mt-1 font-inter">
                  +₹{settings?.hotelFee} Hotel · +₹{settings?.homeFee} Home
                </p>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div className="bg-white rounded-2xl p-8 border-2 border-gold/20 hover:border-gold transition-colors shadow-sm">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center">
                <svg className="w-6 h-6 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-cormorant text-2xl font-bold text-forest">Working Hours</h3>
            </div>
            <div className="h-px bg-gold/20 mb-5" />
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-gold">◆</span>
                <div>
                  <p className="font-semibold text-forest font-inter">Monday – Sunday</p>
                  <p className="text-gray-600 font-inter text-sm">{settings?.hours}</p>
                </div>
              </div>
              <div className="pt-3 border-t border-gold/10 space-y-2">
                <p className="text-sm text-gray-500 font-inter flex items-center gap-2">
                  <span className="text-gold">✓</span> Appointment required
                </p>
                <p className="text-sm text-gray-500 font-inter flex items-center gap-2">
                  <span className="text-gold">✓</span> Same-day bookings available
                </p>
                <p className="text-sm text-gray-500 font-inter flex items-center gap-2">
                  <span className="text-gold">✓</span> Call to check availability
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
