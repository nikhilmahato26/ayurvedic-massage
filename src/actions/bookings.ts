"use server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function updateBookingStatus(id: number, status: string) {
  await prisma.booking.update({ where: { id }, data: { status } })
  revalidatePath("/admin/bookings")
}
