import { createService } from "@/actions/services"

export default function NewServicePage() {
  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-bold text-forest">Add New Service</h1>
        <p className="text-gray-500 font-inter text-sm mt-1">Create a new service offering</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        <form action={createService} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
              Service Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="e.g. Head Massage"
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
                placeholder="e.g. 60 Min"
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
                placeholder="e.g. 1499"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
                Sort Order
              </label>
              <input
                type="number"
                name="order"
                defaultValue={0}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="isVisitFee"
                value="true"
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm font-inter text-gray-600">Is Visit Fee</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="active"
                value="true"
                defaultChecked
                className="w-4 h-4 accent-gold"
              />
              <span className="text-sm font-inter text-gray-600">Active</span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" className="btn-gold">
              Create Service
            </button>
            <a href="/admin/services" className="btn-outline-gold text-sm py-3 px-8 rounded-full border-2 border-gold text-gold hover:bg-gold hover:text-forest transition-colors">
              Cancel
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
