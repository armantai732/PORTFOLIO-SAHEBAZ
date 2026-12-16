
import express from "express";

import uploadVideo from "../middleware/videoUpload.js";

import {
  createVideo,
  getAllVideos,
  getSingleVideo,
  updateVideo,
  deleteVideo,
} from "../controler/videoController.js";

import {
  verifyToken,
  verifyAdmin,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getAllVideos);
router.get("/:id", getSingleVideo);

// Admin Routes
router.post(
  "/",
  verifyToken,
  verifyAdmin,
  uploadVideo.single("video"),
  createVideo
);

router.patch(
  "/:id",
  verifyToken,
  verifyAdmin,
  uploadVideo.single("video"),
  updateVideo
);

router.delete(
  "/:id",
  verifyToken,
  verifyAdmin,
  deleteVideo
);

export default router;
