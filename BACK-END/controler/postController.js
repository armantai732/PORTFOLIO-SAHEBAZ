
import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import Post from "../model/postModel.js";

// Delete uploaded image from server
const deletePostImage = (imagePath) => {
  if (!imagePath) return;

  const filePath = path.join(
    process.cwd(),
    imagePath.replace(/^\/+/, "")
  );

  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

// ADD NEW POST
export const createPost = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      category,
      status,
    } = req.body;

    if (!title || !excerpt || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, description and category are required.",
      });
    }

    const image = req.file
      ? `/uploads/posts/${req.file.filename}`
      : "";

    const post = await Post.create({
      title: title.trim(),
      excerpt: excerpt.trim(),
      category: category.trim(),
      status: status || "Draft",
      image,
    });

    return res.status(201).json({
      success: true,
      message: "Post created successfully.",
      post,
    });
  } catch (error) {
    if (req.file) {
      deletePostImage(`/uploads/posts/${req.file.filename}`);
    }

    console.log("Create Post Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to create post.",
    });
  }
};


// GET ALL POSTS
export const getAllPosts = async (req, res) => {
  try {
    const {
      status,
      category,
      search,
    } = req.query;

    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (category && category !== "All Categories") {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    const posts = await Post.find(filter)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Posts fetched successfully.",
      totalPosts: posts.length,

      totalPublished: await Post.countDocuments({
        status: "Published",
      }),

      totalDraft: await Post.countDocuments({
        status: "Draft",
      }),

      posts,
    });
  } catch (error) {
    console.log("Get All Posts Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch posts.",
    });
  }
};


// GET SINGLE POST
export const getSinglePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID.",
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    return res.status(200).json({
      success: true,
      post,
    });
  } catch (error) {
    console.log("Get Single Post Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch post.",
    });
  }
};




import cloudinary from "../config/cloudinary.js";

// UPDATE POST (PATCH)
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID.",
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    const {
      title,
      excerpt,
      category,
      status,
    } = req.body;

    // Update only provided fields
    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Title cannot be empty.",
        });
      }

      post.title = title.trim();
    }

    if (excerpt !== undefined) {
      post.excerpt = excerpt.trim();
    }

    if (category !== undefined) {
      post.category = category.trim();
    }

    if (status !== undefined) {
      if (!["Published", "Draft"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid post status.",
        });
      }

      post.status = status;
    }

    // Replace image if a new image is uploaded
    if (req.file) {
      if (post.imagePublicId) {
        await cloudinary.uploader.destroy(post.imagePublicId);
      }

      post.image = req.file.path;
      post.imagePublicId = req.file.filename;
    }

    await post.save();

    return res.status(200).json({
      success: true,
      message: "Post updated successfully.",
      post,
    });

  } catch (error) {
    console.log("Update Post Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to update post.",
    });
  }
};


// DELETE POST
export const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID.",
      });
    }

    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    // Delete image from Cloudinary
    if (post.imagePublicId) {
      await cloudinary.uploader.destroy(post.imagePublicId);
    }

    await Post.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully.",
    });

  } catch (error) {
    console.log("Delete Post Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to delete post.",
    });
  }
};


export const addPostComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, message } = req.body;

    // Validate Post ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid post ID.",
      });
    }

    // Validate comment fields
    if (!name?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name and comment message are required.",
      });
    }

    // Find specific post
    const post = await Post.findById(id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: "Post not found.",
      });
    }

    // Only published posts can receive comments
    if (post.status !== "Published") {
      return res.status(403).json({
        success: false,
        message: "Comments are not allowed on draft posts.",
      });
    }

    // Save comment inside this post
    post.comments.push({
      name: name.trim(),
      email: email?.trim() || "",
      message: message.trim(),
      status: "Pending",
    });

    await post.save();

    const savedComment = post.comments[post.comments.length - 1];

    return res.status(201).json({
      success: true,
      message: "Comment added successfully.",
      comment: savedComment,
      commentsCount: post.comments.length,
    });

  } catch (error) {
    console.log("Add Post Comment Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to add comment.",
    });
  }
};



