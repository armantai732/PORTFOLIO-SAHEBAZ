import multer from "multer";
import os from "os";
import path from "path";

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, os.tmpdir());
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || "") || ".mp4";
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `video-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname || "").toLowerCase();
  const allowedExts = [".mp4", ".mov", ".webm", ".mkv", ".avi", ".m4v", ".3gp"];

  if (file.mimetype?.startsWith("video/") || allowedExts.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error("Only valid video files are allowed."), false);
  }
};

const uploadVideo = multer({
  storage,
  fileFilter,
  // No 50 MB file-size limit
});

export default uploadVideo;
