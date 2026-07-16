import { prisma } from "@/prisma";

async function seed() {
    await prisma.user.createMany({
        data: [
            {
                name: "Mari Silva",
                email: "mari.silva@gmail.com"
            },
            {
                name: "Cosme Telles",
                email: "cosme.telles@gmail.com"
            }
        ]
    })
}

seed().then(() => {
    console.log("Database seeded!")
    prisma.$disconnect()
})
