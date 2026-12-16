import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import Post from "../model/postModel.js";
import cloudinary from "../config/cloudinary.js";

// ======================================
// UPLOAD IMAGE TO CLOUDINARY
// ======================================

const isCloudinaryPermissionError = (error) => {
  const code = error?.http_code || error?.error?.http_code;
  const msg = String(error?.message || error?.error?.message || "");
  return code === 403 || msg.includes("403") || msg.includes("missing permissions");
};

const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: "image",
        folder: "portfolio-posts",
        timeout: 120000,
      },
      (error, result) => {
        if (error) {
          console.log("UPLOAD ERROR:", error);
          return reject(error);
        }

        console.log("UPLOAD SUCCESS:", result.secure_url);
        resolve(result);
      }
    );

    uploadStream.end(fileBuffer);
  });
};

const savePostImageLocally = async (file) => {
  const uploadDir = path.join(process.cwd(), "uploads", "posts");
  await fs.promises.mkdir(uploadDir, { recursive: true });

  const ext = path.extname(file.originalname || "") || ".png";
  const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  const filePath = path.join(uploadDir, fileName);

  await fs.promises.writeFile(filePath, file.buffer);
  return `/uploads/posts/${fileName}`;
};

const uploadPostImageAsset = async (file) => {
  try {
    const uploadedImage = await uploadToCloudinary(file.buffer);
    return uploadedImage.secure_url;
  } catch (error) {
    if (isCloudinaryPermissionError(error)) {
      console.warn(
        "Cloudinary upload permission denied (403). Saving post image locally. Update CLOUDINARY_API_KEY permissions to enable Cloudinary uploads."
      );
      return await savePostImageLocally(file);
    }

    throw error;
  }
};

// ======================================
// DELETE CLOUDINARY IMAGE
// ======================================

const deleteCloudinaryImage = async (imageUrl) => {
  if (!imageUrl) return;

  try {
    if (imageUrl.startsWith("/uploads/")) {
      const localPath = path.join(process.cwd(), imageUrl.replace(/^\/+/, ""));
      if (fs.existsSync(localPath)) {
        await fs.promises.unlink(localPath);
      }
      return;
    }

    // Extract public ID from Cloudinary URL
    const urlParts = imageUrl.split("/upload/");

    if (urlParts.length < 2) return;

    let publicId = urlParts[1];

    // Remove version number
    publicId = publicId.replace(/^v\d+\//, "");

    // Remove file extension
    publicId = publicId.replace(/\.[^/.]+$/, "");

    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
    });
  } catch (error) {
    console.log("Cloudinary Delete Error:", error.message);
  }
};

// ======================================
// ADD NEW POST
// ======================================

export const createPost = async (req, res) => {
  try {
    const { title, category, status } = req.body;

    if (!title?.trim() || !category?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title and category are required.",
      });
    }

    if (
      status &&
      !["Published", "Draft"].includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid post status.",
      });
    }

    let image = "";

    // Upload to Cloudinary (with local fallback on Cloudinary 403 permission error)
    if (req.file) {
      image = await uploadPostImageAsset(req.file);
    }

    const post = await Post.create({
      title: title.trim(),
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
    console.log("Create Post Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.message || error?.error?.message || "Failed to create post.",
    });
  }
};

// ======================================
// GET ALL POSTS
// ======================================

export const getAllPosts = async (req, res) => {
  try {
    const { status, category, search } = req.query;

    const filter = {};

    if (status && status !== "All") {
      filter.status = status;
    }

    if (category && category !== "All Categories") {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          category: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    const posts = await Post.find(filter).sort({
      createdAt: -1,
    });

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

// ======================================
// GET SINGLE POST
// ======================================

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

// ======================================
// UPDATE POST (PATCH)
// ======================================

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

    const { title, category, status } = req.body;

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message: "Title cannot be empty.",
        });
      }

      post.title = title.trim();
    }

    if (category !== undefined) {
      if (!category.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category cannot be empty.",
        });
      }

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

    // Upload new image if selected
    if (req.file) {
      const oldImage = post.image;

      post.image = await uploadPostImageAsset(req.file);

      await post.save();

      // Delete previous image
      if (oldImage) {
        await deleteCloudinaryImage(oldImage);
      }

      return res.status(200).json({
        success: true,
        message: "Post updated successfully.",
        post,
      });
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
      message:
        error?.message || error?.error?.message || "Failed to update post.",
    });
  }
};

// ======================================
// DELETE POST
// ======================================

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

    // Delete post from MongoDB
    await Post.findByIdAndDelete(id);

    // Delete image from Cloudinary or local storage
    if (post.image) {
      await deleteCloudinaryImage(post.image);
    }

    return res.status(200).json({
      success: true,
      message: "Post deleted successfully.",
    });
  } catch (error) {
    console.log("Delete Post Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.message || error?.error?.message || "Failed to delete post.",
    });
  }
};
