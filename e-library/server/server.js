import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import booksRouter from "./routes/books.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json()); // important to parse JSON

// Routes
app.use("/api/books", booksRouter);

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/elibrary", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
