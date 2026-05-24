import mongoose  from "mongoose"
import dotenv from "dotenv"
dotenv.config()

export async function connectDB () {
    const uri = process.env.MONGO_URI

    if (!uri) {
        throw new Error("The are not a connection string");
    }

    try {
        await mongoose.connect(uri?.trim(), {dbName: "henryblog"})
        console.log("Connection to MongoDb succeed")
        
    } catch (err) {
        console.error("Connection to MongoDB failed", err)
        process.exit(1)
    }

}