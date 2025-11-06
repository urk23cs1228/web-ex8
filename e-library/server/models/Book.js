import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: String,
  content: String,
  uploadedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Book", bookSchema);
