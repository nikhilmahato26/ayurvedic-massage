interface ServiceCardProps {
  name: string
  duration: string
  price: number
  isVisitFee?: boolean
}

export default function ServiceCard({ name, duration, price, isVisitFee }: ServiceCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow p-6 border border-gold/10 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-cormorant text-xl font-semibold text-forest">{name}</h3>
        {isVisitFee && (
          <span className="text-xs bg-sage/10 text-sage px-2 py-1 rounded-full whitespace-nowrap">Visit Fee</span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs bg-cream text-sage border border-gold/30 px-3 py-1 rounded-full font-inter">
          {duration}
        </span>
        <span className="text-2xl font-bold text-forest font-cormorant">
          ₹{price.toLocaleString("en-IN")}
        </span>
      </div>
      <div className="h-px bg-gold/20" />
      <p className="text-xs text-gray-500 font-inter">
        {isVisitFee ? "Additional charge per visit" : "Per session · By appointment only"}
      </p>
    </div>
  )
}
