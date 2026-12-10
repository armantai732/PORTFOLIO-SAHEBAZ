
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/DB.js";
import router from "./router/router.js";
import cors from "cors";
import contactRouter from "./router/contactRouter.js";

dotenv.config();

const app = express();
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

app.use(express.json());

// MongoDB Connection
connectDB();

// Routes
app.use("/api", router);
app.use("/api/contact", contactRouter);


const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
