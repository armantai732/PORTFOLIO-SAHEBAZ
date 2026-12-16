
import express from "express";

import uploadPostImage from "../middleware/uploadPostImage.js";

import {
  verifyToken,
  verifyAdmin,
} from "../middleware/authMiddleware.js";

import {
  createPost,
  deletePost,
  getAllPosts,
  getSinglePost,
  updatePost,
} from "../controler/postController.js";

const router = express.Router();

// PUBLIC ROUTES

// Get all posts
router.get("/", getAllPosts);

// Get single post
router.get("/:id", getSinglePost);


// ADMIN ONLY ROUTES

// Create new post
router.post(
  "/",
  verifyToken,
  verifyAdmin,
  uploadPostImage.single("image"),
  createPost
);

// Update post
router.patch(
  "/:id",
  verifyToken,
  verifyAdmin,
  uploadPostImage.single("image"),
  updatePost
);

// Delete post
router.delete(
  "/:id",
  verifyToken,
  verifyAdmin,
  deletePost
);

export default router;
