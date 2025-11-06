import express from "express";
import Book from "../models/Book.js";

const router = express.Router();

// GET all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find().sort({ uploadedAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new book
router.post("/", async (req, res) => {
  try {
    const { title, author, content } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });

    const newBook = new Book({ title, author, content });
    await newBook.save();

    res.status(201).json(newBook); // returns the saved book
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
