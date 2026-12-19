import mongoose from "mongoose"
import { ApiError } from "../utils/ApiError.js"

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGO_URI)
        console.log("Db Connected")

    } catch (error) {
        console.log(error?.message || "db connection failed")
    }
}

export {connectDB}