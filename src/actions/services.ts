"use server"
import { z } from "zod"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

const ServiceSchema = z.object({
  name: z.string().min(1),
  duration: z.string().min(1),
  price: z.coerce.number().positive(),
  isVisitFee: z.coerce.boolean().default(false),
  order: z.coerce.number().default(0),
  active: z.coerce.boolean().default(true),
})

export async function createService(formData: FormData) {
  const data = ServiceSchema.parse(Object.fromEntries(formData))
  await prisma.service.create({ data })
  revalidatePath("/")
  revalidatePath("/services")
  redirect("/admin/services")
}

export async function updateService(id: number, formData: FormData) {
  const data = ServiceSchema.parse(Object.fromEntries(formData))
  await prisma.service.update({ where: { id }, data })
  revalidatePath("/")
  revalidatePath("/services")
  redirect("/admin/services")
}

export async function deleteService(id: number) {
  await prisma.service.delete({ where: { id } })
  revalidatePath("/")
  revalidatePath("/services")
  revalidatePath("/admin/services")
}
