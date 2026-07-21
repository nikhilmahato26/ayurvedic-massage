"use client"
import { useFormState, useFormStatus } from "react-dom"
import Image from "next/image"
import { authenticate } from "@/actions/auth"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-gold text-forest font-semibold py-3 rounded-xl hover:bg-amber-400 transition-colors disabled:opacity-70 disabled:cursor-not-allowed font-inter"
    >
      {pending ? "Signing in..." : "Sign In"}
    </button>
  )
}

export default function LoginPage() {
  const [error, dispatch] = useFormState(authenticate, undefined)

  return (
    <div className="min-h-screen bg-forest flex items-center justify-center px-4">
      {/* Background circles */}
      <div className="absolute inset-0 overflow-hidden opacity-5 pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full border border-gold" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full border border-gold" />
      </div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-forest p-8 text-center">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-3 border-gold mx-auto mb-4 shadow-lg">
              <Image src="/logo.jpg" alt="Logo" fill className="object-cover" />
            </div>
            <h1 className="font-cormorant text-2xl font-bold text-gold">Admin Login</h1>
            <p className="text-cream/60 font-inter text-xs mt-1">Ayurvedic Massage Therapists</p>
          </div>

          {/* Form */}
          <form action={dispatch} className="p-8 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="admin@ayurvedic.com"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
                Password
              </label>
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-600 text-sm font-inter text-center">
                {error}
              </div>
            )}

            <SubmitButton />
          </form>
        </div>

        <p className="text-center text-cream/40 text-xs font-inter mt-6">
          Authorized access only
        </p>
      </div>
    </div>
  )
}
