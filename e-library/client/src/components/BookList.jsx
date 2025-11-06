import React from "react";

export default function BookList({ books = [], onRead, onDelete }) {
  if (!books.length) return <p>No books found.</p>;

  return books.map(book => (
    <div key={book._id} className="card">
      <h3>{book.title}</h3>
      <p><strong>Author:</strong> {book.author || "Unknown"}</p>
      {book.description && <p>{book.description}</p>}
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onRead(book)}>Read</button>
        <button className="ghost" onClick={() => onDelete(book._id)}>Delete</button>
      </div>
    </div>
  ));
}
