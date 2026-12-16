
import mongoose from "mongoose";

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },

  category: {
    type: String,
    required: true,
    enum: ["Wedding", "Travel", "Cinematic", "Reels", "Others"],
  },

  video: {
    type: String,
    required: true,
    trim: true,
  },

  status: {
    type: String,
    required: true,
    enum: ["Published", "Draft"],
    default: "Published",
  },
});

const Video = mongoose.model("Video", videoSchema);

export default Video;