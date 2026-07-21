"use client"
import { useState } from "react"
import { createBooking } from "@/actions/booking"

interface Service {
  id: number
  name: string
  duration: string
  price: number
  isVisitFee: boolean
}

export default function BookingForm({ services }: { services: Service[] }) {
  const [visitType, setVisitType] = useState("clinic")
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const regularServices = services.filter((s) => !s.isVisitFee)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const formData = new FormData(e.currentTarget)
    const result = await createBooking(formData)
    setLoading(false)
    if (result?.success) {
      setSuccess(true)
      ;(e.target as HTMLFormElement).reset()
      setVisitType("clinic")
    } else {
      setError(result?.error || "Something went wrong. Please try again.")
    }
  }

  if (success) {
    return (
      <div className="bg-forest/5 border-2 border-gold rounded-2xl p-10 text-center">
        <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-cormorant text-2xl font-bold text-forest mb-2">Booking Received!</h3>
        <p className="text-gray-600 mb-6 font-inter text-sm">
          Thank you! We will contact you shortly to confirm your appointment.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="btn-gold text-sm"
        >
          Book Another
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
          Your Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          required
          placeholder="Enter your full name"
          className="w-full border border-gold/30 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
          Phone Number <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          name="phone"
          required
          placeholder="+91 XXXXX XXXXX"
          className="w-full border border-gold/30 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
          Select Service <span className="text-red-500">*</span>
        </label>
        <select
          name="service"
          required
          className="w-full border border-gold/30 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white appearance-none"
        >
          <option value="">Choose a service...</option>
          {regularServices.map((s) => (
            <option key={s.id} value={s.name}>
              {s.name} — ₹{s.price} ({s.duration})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-forest mb-2 font-inter">
          Visit Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "clinic", label: "Clinic" },
            { value: "home", label: "Home Visit (+₹300)" },
            { value: "hotel", label: "Hotel Visit (+₹500)" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 cursor-pointer transition-all text-xs font-inter text-center ${
                visitType === opt.value
                  ? "border-gold bg-gold/10 text-forest font-semibold"
                  : "border-gold/20 text-gray-500 hover:border-gold/50"
              }`}
            >
              <input
                type="radio"
                name="visitType"
                value={opt.value}
                checked={visitType === opt.value}
                onChange={() => setVisitType(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {(visitType === "home" || visitType === "hotel") && (
        <div>
          <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
            Address <span className="text-red-500">*</span>
          </label>
          <textarea
            name="address"
            required
            rows={2}
            placeholder="Enter your full address..."
            className="w-full border border-gold/30 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white resize-none"
          />
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
          Additional Notes
        </label>
        <textarea
          name="notes"
          rows={3}
          placeholder="Any specific requirements or health conditions we should know..."
          className="w-full border border-gold/30 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 bg-white resize-none"
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm font-inter bg-red-50 p-3 rounded-xl border border-red-200">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-gold py-4 text-base disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? "Submitting..." : "Book My Appointment"}
      </button>

      <p className="text-xs text-gray-400 text-center font-inter">
        By submitting, you agree to be contacted via phone for appointment confirmation.
      </p>
    </form>
  )
}
