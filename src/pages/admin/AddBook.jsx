import React, {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    stock: 0,
    cover: null,
  });

  const [preview, setPreview] = useState(null);

  // Handle input text
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Handle upload file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm({
      ...form,
      cover: file,
    });
    setPreview(URL.createObjectURL(file));
  };

  // Submit ke backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      if (!token) return navigate("/login");

      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("author", form.author);
      formData.append("description", form.description);
      formData.append("stock", form.stock);
      if (form.cover) formData.append("cover", form.cover); // file cover

      await axios.post("http://localhost:5000/api/books", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Buku berhasil ditambahkan!");
      navigate("/admin/kelola-books");
    } catch (error) {
      console.error("Gagal menambah buku:", error);
      alert("Gagal menambah buku");
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md w-full">
      <h2 className="text-2xl font-bold mb-6">Tambah Buku Baru</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* TITLE */}
        <div>
          <label className="block text-sm font-semibold mb-1">Judul Buku</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        {/* AUTHOR */}
        <div>
          <label className="block text-sm font-semibold mb-1">Penulis</label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
          />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block text-sm font-semibold mb-1">Deskripsi</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="border p-2 rounded w-full h-32"
            placeholder="Tuliskan deskripsi buku..."
          />
        </div>

        {/* STOCK */}
        <div>
          <label className="block text-sm font-semibold mb-1">Stok Buku</label>
          <input
            type="number"
            name="stock"
            value={form.stock}
            onChange={handleChange}
            className="border p-2 rounded w-full"
            required
            min="0"
          />
        </div>

        {/* COVER UPLOAD */}
        <div>
          <label className="block text-sm font-semibold mb-1">
            Cover Buku (upload file)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="border p-2 rounded w-full"
          />

          {/* PREVIEW */}
          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="mt-3 w-40 h-56 object-cover rounded-md shadow"
            />
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
        >
          Simpan Buku
        </button>
      </form>
    </div>
  );
}

export default AddBook;
