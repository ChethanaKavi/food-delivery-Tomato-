import mongoose from "mongoose";

export const connectDB = async () => {
     await mongoose.connect("mongodb+srv://chethanakawmini:oiYnKef41xCbOQhi@cluster0.uxzth.mongodb.net/food-delivery").then(()=>console.log("DB Connected"));
}
