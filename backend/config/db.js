import mongoose from "mongoose";


export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://cerenkarademir64:cerenkarademir64@cluster0.mwhin.mongodb.net/Kitchenware').then(()=>console.log("DB Connected"));
}
