"use server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

const BookingSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(10),
  service: z.string().min(1),
  visitType: z.enum(["clinic", "home", "hotel"]),
  address: z.string().optional(),
  notes: z.string().optional(),
})

export async function createBooking(formData: FormData) {
  const parsed = BookingSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) return { error: "Invalid form data" }
  await prisma.booking.create({ data: parsed.data })
  revalidatePath("/admin/(protected)/bookings")
  return { success: true }
}
