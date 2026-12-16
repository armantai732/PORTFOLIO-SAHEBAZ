import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";

import connectDB from "./config/DB.js";

import router from "./router/router.js";
import contactRouter from "./router/contactRouter.js";
import postRoutes from "./router/postRoutes.js";
import videoRoutes from "./router/videoRoutes.js";

dotenv.config();

const app = express();

// ======================================
// CORS CONFIGURATION
// ======================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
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
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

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

app.use("/api/videos", videoRoutes);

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

  const statusCode =
    err.code === "LIMIT_FILE_SIZE" || err.name === "MulterError"
      ? 400
      : err.status || 500;

  res.status(statusCode).json({
    success: false,
    message:
      err.code === "LIMIT_FILE_SIZE"
        ? "Uploaded file is too large."
        : err.message || "Internal Server Error",
  });
});

// ======================================
// SERVER START
// ======================================

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
