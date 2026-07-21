import Link from "next/link"
import { getAllServices } from "@/lib/data"
import { deleteService } from "@/actions/services"

export default async function AdminServicesPage() {
  const services = await getAllServices()

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-cormorant text-3xl font-bold text-forest">Services</h1>
          <p className="text-gray-500 font-inter text-sm mt-1">Manage your service offerings</p>
        </div>
        <Link href="/admin/services/new" className="btn-gold text-sm py-2.5 px-5">
          + Add Service
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <table className="w-full">
          <thead>
            <tr className="bg-forest text-cream">
              <th className="text-left px-6 py-4 text-xs font-inter tracking-wider uppercase">Name</th>
              <th className="text-left px-6 py-4 text-xs font-inter tracking-wider uppercase">Duration</th>
              <th className="text-left px-6 py-4 text-xs font-inter tracking-wider uppercase">Price</th>
              <th className="text-left px-6 py-4 text-xs font-inter tracking-wider uppercase">Type</th>
              <th className="text-left px-6 py-4 text-xs font-inter tracking-wider uppercase">Status</th>
              <th className="text-left px-6 py-4 text-xs font-inter tracking-wider uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {services.map((service) => (
              <tr key={service.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <span className="font-inter text-sm font-semibold text-forest">{service.name}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-xs bg-sage/10 text-sage border border-sage/20 px-2 py-1 rounded-full font-inter">
                    {service.duration}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="font-cormorant text-lg font-bold text-forest">₹{service.price.toLocaleString("en-IN")}</span>
                </td>
                <td className="px-6 py-4">
                  {service.isVisitFee ? (
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded-full font-inter">Visit Fee</span>
                  ) : (
                    <span className="text-xs bg-forest/10 text-forest px-2 py-1 rounded-full font-inter">Service</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  {service.active ? (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-inter">Active</span>
                  ) : (
                    <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full font-inter">Inactive</span>
                  )}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/admin/services/${service.id}/edit`}
                      className="text-xs text-sage hover:text-forest font-inter font-semibold transition-colors"
                    >
                      Edit
                    </Link>
                    <form
                      action={async () => {
                        "use server"
                        await deleteService(service.id)
                      }}
                    >
                      <button
                        type="submit"
                        className="text-xs text-red-500 hover:text-red-700 font-inter font-semibold transition-colors"
                        onClick={(e) => {
                          if (!confirm("Delete this service?")) e.preventDefault()
                        }}
                      >
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
