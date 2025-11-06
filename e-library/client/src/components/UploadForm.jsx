import React, { useRef, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function UploadForm({ onUploaded }) {
  const titleRef = useRef();
  const authorRef = useRef();
  const descRef = useRef();
  const fileRef = useRef();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const title = titleRef.current.value.trim();
    const file = fileRef.current.files[0];
    if (!title || !file) return alert("Title and PDF are required");

    const form = new FormData();
    form.append("title", title);
    form.append("author", authorRef.current.value);
    form.append("description", descRef.current.value);
    form.append("file", file);

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/books`, { method: "POST", body: form });
      if (!res.ok) throw new Error("Upload failed");
      titleRef.current.value = "";
      authorRef.current.value = "";
      descRef.current.value = "";
      fileRef.current.value = "";
      onUploaded && onUploaded();
      alert("Uploaded");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <input ref={titleRef} placeholder="Book title" />
      <input ref={authorRef} placeholder="Author" />
      <input ref={descRef} placeholder="Short description" />
      <input ref={fileRef} type="file" accept="application/pdf" />
      <button type="submit" disabled={loading}>{loading ? "Uploading..." : "Upload"}</button>
    </form>
  );
}
