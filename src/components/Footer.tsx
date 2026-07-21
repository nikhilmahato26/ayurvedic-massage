import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-gold">
                <Image src="/logo.jpg" alt="Logo" fill className="object-cover" />
              </div>
              <div>
                <p className="text-gold font-cormorant font-bold text-xl leading-tight">Ayurvedic</p>
                <p className="text-cream/80 text-xs tracking-widest uppercase">Massage Therapists</p>
              </div>
            </div>
            <p className="text-cream/70 text-sm leading-relaxed">
              Authentic Ayurvedic healing for complete wellness. Professional service for female clients in Ahmedabad &amp; Gandhinagar.
            </p>
            <p className="text-gold font-cormorant italic text-lg">Relax · Rejuvenate · Refresh</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gold font-cormorant text-xl font-semibold mb-4">Quick Links</h3>
            <div className="w-12 h-px bg-gold mb-5" />
            <ul className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Our Services" },
                { href: "/contact", label: "Book Appointment" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-cream/70 hover:text-gold transition-colors text-sm flex items-center gap-2"
                  >
                    <span className="text-gold">›</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-gold font-cormorant text-xl font-semibold mb-4">Contact Us</h3>
            <div className="w-12 h-px bg-gold mb-5" />
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <svg className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <span>Ahmedabad | Gandhinagar, Gujarat</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <svg className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <div>
                  <p>+91 98765 43210</p>
                  <p>+91 98765 43211</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <svg className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span>info@ayurvedicmassage.com</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-cream/70">
                <svg className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                </svg>
                <span>Mon – Sun: 10:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Ayurvedic Massage Therapists. All rights reserved.</p>
          <p>Serving Ahmedabad &amp; Gandhinagar with Authentic Ayurvedic Care</p>
        </div>
      </div>
    </footer>
  )
}
