import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.service.deleteMany()
  await prisma.featureItem.deleteMany()
  await prisma.siteSettings.deleteMany()
  await prisma.adminUser.deleteMany()

  // Services
  const services = [
    { name: "Head Massage", duration: "20-30 Min", price: 499, order: 1 },
    { name: "Foot Massage", duration: "30 Min", price: 699, order: 2 },
    { name: "Hand & Shoulder Massage", duration: "30 Min", price: 799, order: 3 },
    { name: "Back Massage", duration: "45 Min", price: 999, order: 4 },
    { name: "Ayurvedic Body Massage", duration: "60 Min", price: 1499, order: 5 },
    { name: "Deep Relaxation Massage", duration: "60 Min", price: 1799, order: 6 },
    { name: "Full Body Oil Massage", duration: "90 Min", price: 2499, order: 7 },
    { name: "Premium Ayurvedic Therapy", duration: "90 Min", price: 2999, order: 8 },
    { name: "Hotel Visit Service", duration: "Extra", price: 500, isVisitFee: true, order: 9 },
    { name: "Home Visit Service", duration: "Extra", price: 300, isVisitFee: true, order: 10 },
  ]
  for (const s of services) await prisma.service.create({ data: s })

  // Settings
  await prisma.siteSettings.create({
    data: {
      id: 1,
      businessName: "Ayurvedic Massage Therapists",
      tagline: "Relax · Rejuvenate · Refresh",
      heroText:
        "Authentic Ayurvedic healing for complete wellness. Professional male therapist serving female clients in the comfort of your home or clinic.",
      phone1: "+91 98765 43210",
      phone2: "+91 98765 43211",
      email: "info@ayurvedicmassage.com",
      serviceAreas: "Ahmedabad | Gandhinagar",
      hours: "10:00 AM – 6:00 PM",
      hotelFee: 500,
      homeFee: 300,
    },
  })

  // Why Choose Us features
  const whyFeatures = [
    "Professional Male Therapist",
    "Female Clients Only",
    "Ayurvedic Oils & Techniques",
    "Home & Hotel Service Available",
    "Hygienic & Professional Approach",
    "Appointment Required",
  ]
  for (let i = 0; i < whyFeatures.length; i++) {
    await prisma.featureItem.create({
      data: { label: whyFeatures[i], section: "why_choose_us", order: i + 1 },
    })
  }

  // Highlights
  const highlights = [
    "Traditional Kerala Techniques",
    "100% Natural Ayurvedic Oils",
    "Stress & Pain Relief Specialist",
    "Trusted by 500+ Clients",
  ]
  for (let i = 0; i < highlights.length; i++) {
    await prisma.featureItem.create({
      data: { label: highlights[i], section: "highlights", order: i + 1 },
    })
  }

  // Admin user
  const hash = await bcrypt.hash("Admin@123", 12)
  await prisma.adminUser.create({ data: { id: 1, email: "admin@ayurvedic.com", password: hash } })

  console.log("✅ Seed complete")
}

main().catch(console.error).finally(() => prisma.$disconnect())
