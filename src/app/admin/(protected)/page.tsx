import Link from "next/link"
import { getAllServices, getBookingCounts } from "@/lib/data"

export default async function DashboardPage() {
  const [services, counts] = await Promise.all([getAllServices(), getBookingCounts()])

  const stats = [
    {
      label: "Total Services",
      value: services.length,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      color: "bg-forest",
      link: "/admin/services",
    },
    {
      label: "Total Bookings",
      value: counts.total,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      color: "bg-sage",
      link: "/admin/bookings",
    },
    {
      label: "Pending Bookings",
      value: counts.pending,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "bg-amber-500",
      link: "/admin/bookings",
    },
    {
      label: "Confirmed Bookings",
      value: counts.confirmed,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "bg-green-600",
      link: "/admin/bookings",
    },
  ]

  const quickLinks = [
    { href: "/admin/services", label: "Manage Services", desc: "Add, edit or remove services" },
    { href: "/admin/bookings", label: "View Bookings", desc: "Review and manage appointments" },
    { href: "/admin/settings", label: "Site Settings", desc: "Update business info and hours" },
    { href: "/", label: "View Live Site", desc: "Open the public website", external: true },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-bold text-forest">Dashboard</h1>
        <p className="text-gray-500 font-inter text-sm mt-1">Welcome to your admin panel</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.link}>
            <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center text-white flex-shrink-0`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl font-cormorant font-bold text-forest">{stat.value}</p>
                <p className="text-xs text-gray-500 font-inter">{stat.label}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <h2 className="font-cormorant text-xl font-bold text-forest mb-4">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
          >
            <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-all border border-gray-100 hover:border-gold group">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-inter font-semibold text-forest text-sm group-hover:text-gold transition-colors">
                    {link.label}
                  </h3>
                  <p className="text-xs text-gray-400 font-inter mt-0.5">{link.desc}</p>
                </div>
                <svg className="w-5 h-5 text-gray-300 group-hover:text-gold transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
