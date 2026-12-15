
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/DB.js";

import router from "./router/router.js";
import contactRouter from "./router/contactRouter.js";
import postRoutes from "./router/postRoutes.js";

dotenv.config();

const app = express();

// ======================================
// CORS CONFIGURATION
// ======================================

const allowedOrigins = [
  "http://localhost:5173",
  "https://portfolio-sahebaztai.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },

    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
    ],
  })
);

// ======================================
// MIDDLEWARE
// ======================================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ======================================
// DATABASE CONNECTION
// ======================================

connectDB();

// ======================================
// ALL ROUTES
// ======================================

// Main Routes
app.use("/api", router);

// Contact Routes
app.use("/api/contact", contactRouter);

// Post Routes
app.use("/api/posts", postRoutes);

// ======================================
// TEST ROUTE
// ======================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Sahebaz Portfolio Backend is running.",
  });
});

// ======================================
// ERROR HANDLER
// ======================================

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ======================================
// SERVER START
// ======================================

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
