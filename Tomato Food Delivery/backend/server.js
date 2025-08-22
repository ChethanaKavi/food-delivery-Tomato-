import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoutes.js";
import userRouter from "./routes/userRoute.js";
import 'dotenv/config'
import cartRouter from "./routes/cartRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import feedbackRouter from "./routes/feebackRoutes.js";

// app config
const app = express();
const port = 4000;

// middleware
app.use(express.json());  // Add parentheses here
app.use(cors());

//db conncetion
connectDB();


// api endpoints
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)
app.use("/api/feedback", feedbackRouter);


// http method
app.get("/", (req, res) => {
    res.send("API Working");
});

// run express server
app.listen(port, () => {
    console.log(`Server Started on http://localhost:${port}`);
});

