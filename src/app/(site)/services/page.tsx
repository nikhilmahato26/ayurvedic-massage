import Link from "next/link"
import { getServices, getSettings, getFeatures } from "@/lib/data"

const SERVICE_ICONS: Record<string, string> = {
  "Head Massage": "💆",
  "Foot Massage": "🦶",
  "Hand & Shoulder Massage": "💪",
  "Back Massage": "🔙",
  "Ayurvedic Body Massage": "🌿",
  "Deep Relaxation Massage": "🧘",
  "Full Body Oil Massage": "💧",
  "Premium Ayurvedic Therapy": "⭐",
}

export default async function ServicesPage() {
  const [services, settings, whyFeatures] = await Promise.all([
    getServices(),
    getSettings(),
    getFeatures("why_choose_us"),
  ])

  const regularServices = services.filter((s) => !s.isVisitFee)
  const visitFees = services.filter((s) => s.isVisitFee)

  return (
    <div className="pb-16 md:pb-0">
      {/* ── Page Header ── */}
      <section className="bg-forest py-20 px-4 pt-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-48 h-48 rounded-full border border-gold" />
          <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border border-gold" />
        </div>
        <div className="relative z-10">
          <div className="inline-block border-2 border-gold px-8 py-3 rounded-full mb-6">
            <span className="text-gold font-cormorant text-2xl font-bold tracking-widest">SERVICE MENU</span>
          </div>
          <p className="text-cream/70 font-inter text-sm max-w-md mx-auto">
            Authentic Ayurvedic treatments crafted to restore your body&apos;s natural balance
          </p>
          <div className="flex items-center gap-4 justify-center mt-6">
            <div className="flex-1 h-px bg-gold/30 max-w-[100px]" />
            <span className="text-gold text-xl">✦</span>
            <div className="flex-1 h-px bg-gold/30 max-w-[100px]" />
          </div>
        </div>
      </section>

      {/* ── Services Table ── */}
      <section className="bg-cream py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-gold/20">
            {/* Table header */}
            <div className="grid grid-cols-12 bg-forest px-6 py-4">
              <div className="col-span-6 text-cream/80 font-inter text-xs tracking-[0.2em] uppercase font-semibold">
                SERVICE
              </div>
              <div className="col-span-3 text-cream/80 font-inter text-xs tracking-[0.2em] uppercase font-semibold text-center">
                DURATION
              </div>
              <div className="col-span-3 text-cream/80 font-inter text-xs tracking-[0.2em] uppercase font-semibold text-right">
                PRICE (₹)
              </div>
            </div>

            {/* Rows */}
            {regularServices.map((service, idx) => (
              <div
                key={service.id}
                className={`grid grid-cols-12 px-6 py-5 items-center border-b border-gold/10 transition-colors hover:bg-gold/5 ${
                  idx % 2 === 0 ? "bg-cream" : "bg-lightcream"
                }`}
              >
                <div className="col-span-6 flex items-center gap-3">
                  <span className="text-2xl">{SERVICE_ICONS[service.name] ?? "🌸"}</span>
                  <span className="font-cormorant text-lg font-semibold text-forest">{service.name}</span>
                </div>
                <div className="col-span-3 text-center">
                  <span className="text-xs bg-sage/10 text-sage border border-sage/20 px-3 py-1 rounded-full font-inter">
                    {service.duration}
                  </span>
                </div>
                <div className="col-span-3 text-right">
                  <span className="font-cormorant text-xl font-bold text-forest">
                    ₹{service.price.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Visit Fees */}
          {visitFees.length > 0 && (
            <div className="mt-6 bg-forest rounded-2xl p-6 shadow-lg">
              <h3 className="text-gold font-cormorant text-xl font-bold mb-4 text-center">
                Visit Charges (Additional)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {visitFees.map((fee) => (
                  <div
                    key={fee.id}
                    className="flex items-center justify-between bg-sage/30 rounded-xl p-4 border border-gold/20"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{fee.name.includes("Hotel") ? "🏨" : "🏠"}</span>
                      <span className="text-cream font-inter text-sm">{fee.name}</span>
                    </div>
                    <span className="text-gold font-cormorant text-2xl font-bold">
                      +₹{fee.price}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-cream/50 text-xs font-inter text-center mt-4">
                Visit charges are in addition to the service price
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="bg-lightcream py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-cormorant text-3xl md:text-4xl font-bold text-forest">Why Choose Us</h2>
            <div className="gold-divider max-w-xs mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {whyFeatures.map((feature) => (
              <div
                key={feature.id}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-gold/10"
              >
                <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="font-inter text-sm font-semibold text-forest">{feature.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer CTA Strip ── */}
      <section className="bg-forest py-12 px-4 text-center">
        <p className="text-gold font-cormorant text-3xl italic mb-4">
          {settings?.tagline ?? "Relax · Rejuvenate · Refresh"}
        </p>
        <p className="text-cream/60 font-inter text-sm mb-6">
          Serving {settings?.serviceAreas} · {settings?.hours}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact" className="btn-gold">
            Book Now
          </Link>
          <a href={`tel:${settings?.phone1?.replace(/\s/g, "")}`} className="btn-outline-gold">
            Call Us
          </a>
        </div>
      </section>
    </div>
  )
}
