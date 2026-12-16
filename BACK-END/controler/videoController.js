import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import Video from "../model/videoModel.js";
import cloudinary from "../config/cloudinary.js";

const LARGE_VIDEO_THRESHOLD = 20 * 1024 * 1024;

const isCloudinaryPermissionError = (error) => {
  const code = error?.http_code || error?.error?.http_code;
  const msg = String(error?.message || error?.error?.message || "");
  return code === 403 || msg.includes("403") || msg.includes("missing permissions");
};

const removeTempFile = async (filePath) => {
  if (!filePath) return;

  try {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch (err) {
    console.warn("Temp video cleanup error:", err.message);
  }
};

// Upload video file to Cloudinary
const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const options = {
      resource_type: "video",
      folder: "portfolio-videos",
      timeout: 300000,
    };

    const callback = (error, result) => {
      if (error) {
        return reject(error);
      }
      resolve(result);
    };

    if (file.size > LARGE_VIDEO_THRESHOLD) {
      cloudinary.uploader.upload_large(
        file.path,
        {
          ...options,
          chunk_size: 6000000,
        },
        callback
      );
    } else {
      cloudinary.uploader.upload(file.path, options, callback);
    }
  });
};

const saveVideoLocally = async (file) => {
  const uploadDir = path.join(process.cwd(), "uploads", "videos");
  await fs.promises.mkdir(uploadDir, { recursive: true });

  const ext = path.extname(file.originalname || "") || ".mp4";
  const fileName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  const targetPath = path.join(uploadDir, fileName);

  await fs.promises.copyFile(file.path, targetPath);
  return `/uploads/videos/${fileName}`;
};

const uploadVideoAsset = async (file) => {
  try {
    const uploadResult = await uploadToCloudinary(file);
    return uploadResult.secure_url;
  } catch (error) {
    if (isCloudinaryPermissionError(error)) {
      console.warn(
        "Cloudinary upload permission denied (403). Saving video locally. Update CLOUDINARY_API_KEY permissions to enable Cloudinary uploads."
      );
      return await saveVideoLocally(file);
    }

    throw error;
  } finally {
    await removeTempFile(file.path);
  }
};

const deleteVideoAsset = async (videoUrl) => {
  if (!videoUrl) return;

  try {
    if (videoUrl.startsWith("/uploads/")) {
      const localPath = path.join(process.cwd(), videoUrl.replace(/^\/+/, ""));
      if (fs.existsSync(localPath)) {
        await fs.promises.unlink(localPath);
      }
      return;
    }

    const urlParts = videoUrl.split("/upload/");
    if (urlParts.length < 2) return;

    let publicId = urlParts[1];
    publicId = publicId.replace(/^v\d+\//, "");
    publicId = publicId.replace(/\.[^/.]+$/, "");

    await cloudinary.uploader.destroy(publicId, {
      resource_type: "video",
    });
  } catch (error) {
    console.warn("Delete Video Asset Error:", error.message);
  }
};

// CREATE VIDEO
export const createVideo = async (req, res) => {
  try {
    const { title, category, status } = req.body || {};

    if (!title?.trim() || !category?.trim()) {
      await removeTempFile(req.file?.path);
      return res.status(400).json({
        success: false,
        message: "Title and category are required.",
      });
    }

    if (status && !["Published", "Draft"].includes(status)) {
      await removeTempFile(req.file?.path);
      return res.status(400).json({
        success: false,
        message: "Invalid video status.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a video file.",
      });
    }

    const videoUrl = await uploadVideoAsset(req.file);

    const newVideo = await Video.create({
      title: title.trim(),
      category: category.trim(),
      video: videoUrl,
      status: status || "Published",
    });

    return res.status(201).json({
      success: true,
      message: "Video uploaded successfully.",
      data: newVideo,
    });
  } catch (error) {
    await removeTempFile(req.file?.path);
    console.error("Create Video Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.message || error?.error?.message || "Video upload failed.",
    });
  }
};

// GET ALL VIDEOS
export const getAllVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ _id: -1 });

    return res.status(200).json({
      success: true,
      data: videos,
    });
  } catch (error) {
    console.error("Get Videos Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE VIDEO
export const getSingleVideo = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid video ID.",
      });
    }

    const video = await Video.findById(id);

    if (!video) {
      return res.status(404).json({
        success: false,
        message: "Video not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: video,
    });
  } catch (error) {
    console.error("Get Single Video Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE VIDEO
export const updateVideo = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      await removeTempFile(req.file?.path);
      return res.status(400).json({
        success: false,
        message: "Invalid video ID.",
      });
    }

    const existingVideo = await Video.findById(id);

    if (!existingVideo) {
      await removeTempFile(req.file?.path);
      return res.status(404).json({
        success: false,
        message: "Video not found.",
      });
    }

    const { title, category, status } = req.body || {};

    if (title !== undefined) {
      if (!title.trim()) {
        await removeTempFile(req.file?.path);
        return res.status(400).json({
          success: false,
          message: "Title cannot be empty.",
        });
      }
      existingVideo.title = title.trim();
    }

    if (category !== undefined) {
      if (!category.trim()) {
        await removeTempFile(req.file?.path);
        return res.status(400).json({
          success: false,
          message: "Category cannot be empty.",
        });
      }
      existingVideo.category = category.trim();
    }

    if (status !== undefined) {
      if (!["Published", "Draft"].includes(status)) {
        await removeTempFile(req.file?.path);
        return res.status(400).json({
          success: false,
          message: "Invalid video status.",
        });
      }
      existingVideo.status = status;
    }

    // Replace video only if a new file is selected
    let oldVideoUrl = "";
    if (req.file) {
      oldVideoUrl = existingVideo.video;
      existingVideo.video = await uploadVideoAsset(req.file);
    }

    await existingVideo.save();

    if (oldVideoUrl) {
      await deleteVideoAsset(oldVideoUrl);
    }

    return res.status(200).json({
      success: true,
      message: "Video updated successfully.",
      data: existingVideo,
    });
  } catch (error) {
    await removeTempFile(req.file?.path);
    console.error("Update Video Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.message || error?.error?.message || "Failed to update video.",
    });
  }
};

// DELETE VIDEO
export const deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid video ID.",
      });
    }

    const deletedVideo = await Video.findByIdAndDelete(id);

    if (!deletedVideo) {
      return res.status(404).json({
        success: false,
        message: "Video not found.",
      });
    }

    if (deletedVideo.video) {
      await deleteVideoAsset(deletedVideo.video);
    }

    return res.status(200).json({
      success: true,
      message: "Video deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Video Error:", error);

    return res.status(500).json({
      success: false,
      message:
        error?.message || error?.error?.message || "Failed to delete video.",
    });
  }
};
