import { getServices, getSettings } from "@/lib/data"
import BookingForm from "@/components/BookingForm"

export default async function ContactPage() {
  const [services, settings] = await Promise.all([getServices(), getSettings()])

  return (
    <div className="pb-16 md:pb-0">
      {/* Page Header */}
      <section className="bg-forest py-20 pt-28 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-48 h-48 rounded-full border border-gold" />
          <div className="absolute bottom-10 right-10 w-64 h-64 rounded-full border border-gold" />
        </div>
        <div className="relative z-10">
          <div className="inline-block border-2 border-gold px-8 py-3 rounded-full mb-4">
            <span className="text-gold font-cormorant text-2xl font-bold tracking-widest">BOOK APPOINTMENT</span>
          </div>
          <p className="text-cream/70 font-inter text-sm max-w-md mx-auto mt-3">
            Fill in the form below and we will contact you to confirm your appointment
          </p>
        </div>
      </section>

      {/* Contact + Booking */}
      <section className="bg-cream py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Left: Contact Info */}
          <div>
            <h2 className="font-cormorant text-3xl font-bold text-forest mb-2">Get In Touch</h2>
            <div className="w-16 h-0.5 bg-gold mb-6" />
            <p className="text-gray-500 font-inter text-sm mb-8 leading-relaxed">
              We provide professional Ayurvedic massage therapy for female clients. Contact us to schedule your appointment or for any queries.
            </p>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-forest">Service Areas</h3>
                  <p className="text-gray-600 font-inter text-sm mt-1">{settings?.serviceAreas}</p>
                  <p className="text-sm text-sage font-inter mt-1">Home &amp; Hotel visits available</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-forest">Working Hours</h3>
                  <p className="text-gray-600 font-inter text-sm mt-1">Monday – Sunday</p>
                  <p className="text-sage font-semibold font-inter text-sm">{settings?.hours}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-forest">Phone</h3>
                  <a href={`tel:${settings?.phone1?.replace(/\s/g, "")}`} className="text-forest hover:text-gold transition-colors font-inter text-sm font-semibold mt-1 block">
                    {settings?.phone1}
                  </a>
                  {settings?.phone2 && (
                    <a href={`tel:${settings?.phone2?.replace(/\s/g, "")}`} className="text-forest hover:text-gold transition-colors font-inter text-sm font-semibold block">
                      {settings?.phone2}
                    </a>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-cormorant text-xl font-bold text-forest">Email</h3>
                  <a href={`mailto:${settings?.email}`} className="text-forest hover:text-gold transition-colors font-inter text-sm mt-1 block">
                    {settings?.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Visit fee note */}
            <div className="mt-8 bg-forest/5 border border-gold/30 rounded-2xl p-5">
              <h4 className="font-cormorant text-lg font-bold text-forest mb-3">Visit Charges</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm font-inter">
                  <span className="text-gray-600 flex items-center gap-2"><span>🏨</span> Hotel Visit</span>
                  <span className="font-bold text-forest">+₹{settings?.hotelFee}</span>
                </div>
                <div className="flex items-center justify-between text-sm font-inter">
                  <span className="text-gray-600 flex items-center gap-2"><span>🏠</span> Home Visit</span>
                  <span className="font-bold text-forest">+₹{settings?.homeFee}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gold/10">
            <h2 className="font-cormorant text-3xl font-bold text-forest mb-2">Book Your Session</h2>
            <div className="w-16 h-0.5 bg-gold mb-6" />
            <BookingForm services={services} />
          </div>
        </div>
      </section>
    </div>
  )
}
