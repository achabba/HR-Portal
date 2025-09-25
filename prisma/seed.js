/* eslint-disable no-console */
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10)

  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      name: "Admin user",
      role: "ADMIN",
      passwordHash,
    },
  })

  const emp1 = await prisma.employee.create({
    data: {
      firstName: "Ahaana",
      lastName: "Chabba",
      title: "Software Engineer",
      department: "Engineering",
      email: "ahaana@example.com",
    }
  })

  const job = await prisma.job.create({
    data: {
      title: "Frontend Engineer",
      location: "Boston, MA",
      department: "Engineering",
      description: "Build UI with Next.js and Tailwind.",
    }
  })

  const candidate = await prisma.candidate.create({
    data: {
      name: "Sami Student",
      email: "sami@example.com",
      resumeUrl: "https://example.com/resume.pdf"
    }
  })

  await prisma.application.create({
    data: {
      jobId: job.id,
      candidateId: candidate.id,
      stage: "Applied"
    }
  })

  const cycle = await prisma.reviewCycle.create({
    data: {
      name: "2025 H1",
      startDate: new Date(),
      endDate: new Date(Date.now() + 1000*60*60*24*90)
    }
  })

  await prisma.performanceReview.create({
    data: {
      employeeId: emp1.id,
      cycleId: cycle.id,
      rating: 4,
      feedback: "Strong collaborator, growing quickly.",
      signedOff: false
    }
  })

  console.log("Seed complete. Admin user: admin@example.com / password123")
}

main().catch(e => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
