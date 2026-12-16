import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";


const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export { prisma };




export const connectDb = async()=>{
    try {
        await prisma.$connect()

        console.log("DB Connected");
        

    } catch (error) {
        console.log("DB Conection Error",error.message);

        process.exit(1)

        
        
    }
} 