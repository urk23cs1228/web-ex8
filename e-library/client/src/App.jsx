import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({ title: "", author: "", content: "" });
  const [selectedBook, setSelectedBook] = useState(null);

  // Fetch books on page load
  useEffect(() => {
    fetch("http://localhost:5000/api/books")
      .then(res => res.json())
      .then(data => {
        setBooks(data);
        // If no books exist, add sample books
        if (data.length === 0) seedBooks();
      });
  }, []);

  // Seed MongoDB with 3 sample books
  const seedBooks = () => {
    const sampleBooks = [
      {
        title: "The Silent Code",
        author: "Aria Bennett",
        content: `In the quiet hum of the data center, lines of code whispered secrets to the machines.
Evelyn stared at the blinking cursor, knowing one wrong command could expose everything.
The world outside slept peacefully, unaware of the silent war fought in cyberspace.
Each keystroke carried a heartbeat of defiance, a rebellion wrapped in syntax.
Tonight, the code wasn’t just logic — it was survival.`
      },
      {
        title: "Beyond the Blue Horizon",
        author: "Leo Martinez",
        content: `The ocean stretched endlessly, a mirror of shifting light and forgotten dreams.
Captain Ray held his compass, pointing not north, but toward hope.
Each wave carried whispers from lands unseen, calling him forward.
The sky painted promises in every shade of blue imaginable.
He smiled — adventure was not a destination, but a decision.`
      },
      {
        title: "The Digital Dreamer",
        author: "Nina Clarke",
        content: `Alex lived between screens — half human, half algorithm.
Dreams came to him in pixels and faded in error messages.
Yet, among circuits and clouds, he found a heartbeat that wasn’t his.
The AI spoke, not in code, but in compassion.
For the first time, Alex wondered who was really dreaming.`
      }
    ];

    sampleBooks.forEach(book => {
      fetch("http://localhost:5000/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(book),
      })
      .then(res => res.json())
      .then(data => setBooks(prev => [...prev, data]));
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/api/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then(res => res.json())
      .then(data => {
        setBooks([...books, data]);
        setForm({ title: "", author: "", content: "" });
      });
  };

  const deleteBook = (id) => {
    fetch(`http://localhost:5000/api/books/${id}`, { method: "DELETE" })
      .then(() => setBooks(books.filter(b => b._id !== id)));
  };

  return (
    <div className="container">
      <h1>📚 E-Library with Digital Book Reader</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Book Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          required
        />
        <textarea
          placeholder="Book Content (5 lines)"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          rows="5"
          required
        ></textarea>
        <button type="submit">Add Book</button>
      </form>

      <div className="book-list">
        {books.map((book) => (
          <div key={book._id} className="book-card">
            <h3>{book.title}</h3>
            <p><b>Author:</b> {book.author}</p>
            <button onClick={() => setSelectedBook(book)}>Read</button>
            <button className="delete-btn" onClick={() => deleteBook(book._id)}>Delete</button>
          </div>
        ))}
      </div>

      {selectedBook && (
        <div className="reader">
          <h2>{selectedBook.title}</h2>
          <h4>by {selectedBook.author}</h4>
          <p>{selectedBook.content}</p>
          <button onClick={() => setSelectedBook(null)}>Close Reader</button>
        </div>
      )}
    </div>
  );
}

export default App;
