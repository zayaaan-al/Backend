import mongoose from "mongoose";

export default async function connection(){
    const db = await mongoose.connect('mongodb+srv://arairafashion_db_user:efoffn8496gif4s5@cluster0.cpdh7t7.mongodb.net/');
    console.log("Database connected");
    return db;
    
}