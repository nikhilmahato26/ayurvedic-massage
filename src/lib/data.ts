import { cache } from "react"
import { prisma } from "./prisma"

export const getServices = cache(() =>
  prisma.service.findMany({ where: { active: true }, orderBy: { order: "asc" } })
)
export const getAllServices = cache(() =>
  prisma.service.findMany({ orderBy: { order: "asc" } })
)
export const getSettings = cache(() => prisma.siteSettings.findFirst())
export const getFeatures = cache((section: string) =>
  prisma.featureItem.findMany({ where: { section }, orderBy: { order: "asc" } })
)
export const getBookings = cache(() =>
  prisma.booking.findMany({ orderBy: { createdAt: "desc" } })
)
export const getBookingCounts = cache(async () => {
  const [total, pending, confirmed] = await Promise.all([
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "pending" } }),
    prisma.booking.count({ where: { status: "confirmed" } }),
  ])
  return { total, pending, confirmed }
})
