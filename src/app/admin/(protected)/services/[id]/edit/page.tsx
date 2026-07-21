import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { updateService } from "@/actions/services"

export default async function EditServicePage({ params }: { params: { id: string } }) {
  const service = await prisma.service.findUnique({ where: { id: Number(params.id) } })
  if (!service) notFound()

  const updateWithId = updateService.bind(null, service.id)

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-bold text-forest">Edit Service</h1>
        <p className="text-gray-500 font-inter text-sm mt-1">Update service details</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <form action={updateWithId} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
              Service Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              defaultValue={service.name}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
                Duration <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="duration"
                required
                defaultValue={service.duration}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
                Price (₹) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                required
                min={1}
                defaultValue={service.price}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
              Sort Order
            </label>
            <input
              type="number"
              name="order"
              defaultValue={service.order}
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
            />
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="isVisitFee"
                value="true"
                defaultChecked={service.isVisitFee}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm font-inter text-gray-600">Is Visit Fee</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="active"
                value="true"
                defaultChecked={service.active}
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm font-inter text-gray-600">Active</span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-gold">
              Save Changes
            </button>
            <a href="/admin/services" className="border-2 border-gold text-gold px-8 py-3 rounded-full hover:bg-gold hover:text-forest transition-colors text-sm font-inter">
              Cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
