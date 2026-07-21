import { getSettings } from "@/lib/data"
import { updateSettings } from "@/actions/settings"

export default async function SettingsPage() {
  const settings = await getSettings()

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="font-cormorant text-3xl font-bold text-forest">Site Settings</h1>
        <p className="text-gray-500 font-inter text-sm mt-1">Update your business information</p>
      </div>

      <form action={updateSettings} className="space-y-8">
        {/* Business Info */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="font-cormorant text-xl font-bold text-forest mb-5 pb-3 border-b border-gold/20">
            Business Information
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Business Name</label>
              <input
                type="text"
                name="businessName"
                defaultValue={settings?.businessName}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Tagline</label>
              <input
                type="text"
                name="tagline"
                defaultValue={settings?.tagline}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Hero Text</label>
              <textarea
                name="heroText"
                rows={3}
                defaultValue={settings?.heroText}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="font-cormorant text-xl font-bold text-forest mb-5 pb-3 border-b border-gold/20">
            Contact Details
          </h2>
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Phone 1</label>
                <input
                  type="text"
                  name="phone1"
                  defaultValue={settings?.phone1}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Phone 2</label>
                <input
                  type="text"
                  name="phone2"
                  defaultValue={settings?.phone2 ?? ""}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Email</label>
              <input
                type="email"
                name="email"
                defaultValue={settings?.email}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
          </div>
        </div>

        {/* Hours & Location */}
        <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
          <h2 className="font-cormorant text-xl font-bold text-forest mb-5 pb-3 border-b border-gold/20">
            Hours & Location
          </h2>
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">
                Service Areas <span className="text-gray-400 font-normal">(separate with |)</span>
              </label>
              <input
                type="text"
                name="serviceAreas"
                defaultValue={settings?.serviceAreas}
                placeholder="Ahmedabad | Gandhinagar"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Business Hours</label>
              <input
                type="text"
                name="hours"
                defaultValue={settings?.hours}
                placeholder="10:00 AM – 6:00 PM"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Hotel Visit Fee (₹)</label>
                <input
                  type="number"
                  name="hotelFee"
                  defaultValue={settings?.hotelFee}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-forest mb-1.5 font-inter">Home Visit Fee (₹)</label>
                <input
                  type="number"
                  name="homeFee"
                  defaultValue={settings?.homeFee}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm font-inter focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20"
                />
              </div>
            </div>
          </div>
        </div>

        <button type="submit" className="btn-gold">
          Save Settings
        </button>
      </form>
    </div>
  )
}
