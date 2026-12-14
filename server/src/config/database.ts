import mongoose from "mongoose";

const dbConnection = async (): Promise<void> =>{
    await mongoose.connect("mongodb://127.0.0.1:27017/spendwise");
    console.log("MongoDB connected successfully");
}

export default dbConnection;