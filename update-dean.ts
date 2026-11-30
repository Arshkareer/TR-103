import { prisma } from "./lib/prisma"

async function updateDean() {
  try {
    const dean = await prisma.user.update({
      where: { urn: "DEAN001" },
      data: { name: "Dr. Akshay Girdhar" },
    })
    console.log("✅ Dean name updated:", dean.name)
  } catch (error) {
    console.error("❌ Error:", error)
  } finally {
    await prisma.$disconnect()
  }
}

updateDean()
