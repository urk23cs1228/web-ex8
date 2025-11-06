import React from "react";

export default function ReaderModal({ book, onClose }) {
  // book.filePath is like /uploads/xxxx.pdf — server serves it
  const src = book.filePath.startsWith("http") ? book.filePath : `${book.filePath}`;
  return (
    <div className="reader-modal" onClick={onClose}>
      <div className="reader-box" onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div><strong>{book.title}</strong> — {book.author}</div>
          <button onClick={onClose}>Close</button>
        </div>
        <iframe title={book.title} src={src} />
      </div>
    </div>
  );
}
