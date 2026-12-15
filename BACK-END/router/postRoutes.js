
import express from "express";



import uploadPostImage from "../middleware/uploadPostImage.js";

import {
  verifyToken,
  verifyAdmin,
} from "../middleware/authMiddleware.js";
import { addPostComment, createPost, deletePost, getAllPosts, getSinglePost, updatePost } from "../controler/postController.js";

const router = express.Router();

// ==========================================
// PUBLIC ROUTES
// ==========================================

// Get all posts
router.get("/", getAllPosts);

// Get single post by ID
router.get("/:id", getSinglePost);

// ==========================================
// ADMIN ONLY ROUTES
// ==========================================

// Add new post with image
router.post(
  "/",
  verifyToken,
  verifyAdmin,
  uploadPostImage.single("image"),
  createPost
);

// Update post with optional new image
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

// ==========================================
// COMMENT ROUTE
// ==========================================

// Add comment to a specific post
router.post(
  "/:id/comments",
  addPostComment
);

export default router;
