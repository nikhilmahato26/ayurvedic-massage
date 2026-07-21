"use server"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

export async function updateSettings(formData: FormData) {
  const data = {
    businessName: formData.get("businessName") as string,
    tagline: formData.get("tagline") as string,
    heroText: formData.get("heroText") as string,
    phone1: formData.get("phone1") as string,
    phone2: formData.get("phone2") as string,
    email: formData.get("email") as string,
    serviceAreas: formData.get("serviceAreas") as string,
    hours: formData.get("hours") as string,
    hotelFee: Number(formData.get("hotelFee")),
    homeFee: Number(formData.get("homeFee")),
  }
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    create: { id: 1, ...data },
    update: data,
  })
  revalidatePath("/")
  revalidatePath("/contact")
  revalidatePath("/admin/settings")
}
