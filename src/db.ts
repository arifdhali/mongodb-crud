import dotenv from "dotenv";
dotenv.config();
import mongoose from 'mongoose';
import { dot } from "node:test/reporters";

const connectDB = async () => {
    try {
        let connection = await mongoose.connect(process.env.MONGO_URL as string);
        console.log("MongoDB Connected");

    } catch (err) {
        console.error("Error connecting to MongoDB:", err);
    }
}
export default connectDB;