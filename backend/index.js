
import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import { connectDb } from "./utlis/prisma.js";
import authRouter from "./routes/auth.route.js";
import cors from "cors"
import contentRouter from "./routes/content.router.js";

const app = express();
dotenv.config()


app.use(express.json());
app.use(cookieParser())
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials:true
    
}))


// Home Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running!"
    });
});
app.use("/api/auth",authRouter)
app.use("/api/content",contentRouter)


const PORT = process.env.PORT ||6000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    connectDb()
});
