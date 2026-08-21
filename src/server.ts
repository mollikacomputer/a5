import app from "./app";
import { prisma } from "./lib/prisma";
const PORT = process.env.PORT;
import "dotenv/config";
async function main(){
    try {
        // await prisma.$connect();
        console.log("Connect to the database successfully!")
        app.listen(PORT, ()=>{
            console.log(`Assignment 5 server is running on port: ${PORT}`)
        })
    } catch (error) {
        console.log("Error Starting the server", error);
        // await prisma.$disconnect();
        process.exit(1);
    }
}
main();