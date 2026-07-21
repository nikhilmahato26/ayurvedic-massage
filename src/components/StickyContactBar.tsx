"use client"
export default function StickyContactBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-forest border-t-2 border-gold">
      <a
        href="tel:+919876543210"
        className="flex items-center justify-center gap-3 py-4 text-cream hover:bg-sage transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-gold flex items-center justify-center">
          <svg className="w-4 h-4 text-forest" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
          </svg>
        </div>
        <span className="font-semibold tracking-wide text-gold">Call to Book</span>
        <span className="text-cream/80 text-sm">+91 98765 43210</span>
      </a>
    </div>
  )
}
