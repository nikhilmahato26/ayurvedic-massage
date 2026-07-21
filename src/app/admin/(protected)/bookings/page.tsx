import { getBookings } from "@/lib/data"
import { updateBookingStatus } from "@/actions/bookings"

const STATUS_STYLES: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-600",
}

export default async function BookingsPage() {
  const bookings = await getBookings()

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-bold text-forest">Bookings</h1>
        <p className="text-gray-500 font-inter text-sm mt-1">
          {bookings.length} total appointment{bookings.length !== 1 ? "s" : ""}
        </p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-14 text-center border border-gray-100">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="font-cormorant text-xl font-bold text-forest mb-2">No bookings yet</h3>
          <p className="text-gray-400 font-inter text-sm">Appointments will appear here once submitted</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-forest text-cream">
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Name</th>
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Phone</th>
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Service</th>
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Visit</th>
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Status</th>
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Date</th>
                  <th className="text-left px-5 py-4 text-xs font-inter tracking-wider uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-inter text-sm font-semibold text-forest">{booking.name}</p>
                      {booking.address && (
                        <p className="text-xs text-gray-400 mt-0.5 max-w-[150px] truncate">{booking.address}</p>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <a href={`tel:${booking.phone}`} className="text-sm font-inter text-sage hover:text-forest transition-colors">
                        {booking.phone}
                      </a>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-sm font-inter text-gray-600">{booking.service}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs bg-forest/10 text-forest px-2 py-1 rounded-full font-inter capitalize">
                        {booking.visitType}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs px-2 py-1 rounded-full font-inter capitalize font-semibold ${STATUS_STYLES[booking.status] ?? "bg-gray-100 text-gray-500"}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="text-xs text-gray-400 font-inter">
                        {new Date(booking.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex flex-col gap-1">
                        {booking.status !== "confirmed" && (
                          <form
                            action={async () => {
                              "use server"
                              await updateBookingStatus(booking.id, "confirmed")
                            }}
                          >
                            <button type="submit" className="text-xs text-green-600 hover:text-green-800 font-inter font-semibold transition-colors">
                              Confirm
                            </button>
                          </form>
                        )}
                        {booking.status !== "cancelled" && (
                          <form
                            action={async () => {
                              "use server"
                              await updateBookingStatus(booking.id, "cancelled")
                            }}
                          >
                            <button type="submit" className="text-xs text-red-500 hover:text-red-700 font-inter font-semibold transition-colors">
                              Cancel
                            </button>
                          </form>
                        )}
                        {booking.status !== "pending" && (
                          <form
                            action={async () => {
                              "use server"
                              await updateBookingStatus(booking.id, "pending")
                            }}
                          >
                            <button type="submit" className="text-xs text-amber-600 hover:text-amber-800 font-inter font-semibold transition-colors">
                              Reset
                            </button>
                          </form>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
