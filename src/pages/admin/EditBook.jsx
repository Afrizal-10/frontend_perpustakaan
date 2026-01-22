import React, {useEffect, useState} from "react";
import axios from "axios";
import {useParams, useNavigate} from "react-router-dom";

export default function EditBook() {
  const {id} = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    stock: "",
    cover: "",
  });

  const [newCover, setNewCover] = useState(null);
  const [loading, setLoading] = useState(true);

  // GET book by ID
  useEffect(() => {
    const fetchBookById = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`, {
          headers: {Authorization: `Bearer ${token}`},
        });

        setForm({
          title: res.data.title,
          author: res.data.author,
          description: res.data.description,
          stock: res.data.stock,
          cover: res.data.cover,
        });
      } catch (error) {
        console.log("Error fetching book by ID:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookById();
  }, [id, token]);

  // Upload cover ke Cloudinary (jika ada file baru)
  const uploadCover = async () => {
    if (!newCover) return form.cover; // jika tidak ganti gambar

    const data = new FormData();
    data.append("file", newCover);
    data.append("upload_preset", "ml_default"); // sesuaikan preset Cloudinary kamu

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dqsvttuz6/image/upload",
        data
      );

      return res.data.secure_url; // URL gambar baru
    } catch (error) {
      console.log("Error uploading image:", error);
      return form.cover; // fallback: tetap pakai gambar lama
    }
  };

  // Submit form update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const coverURL = await uploadCover(); // upload jika ada file baru

      await axios.put(
        `http://localhost:5000/api/books/${id}`,
        {
          ...form,
          cover: coverURL,
        },
        {
          headers: {Authorization: `Bearer ${token}`},
        }
      );

      alert("Buku berhasil diperbarui!");
      navigate("/admin/kelola-books");
    } catch (error) {
      console.log("Error updating book:", error);
      alert("Gagal update buku.");
    }
  };

  if (loading) {
    return <p className="text-gray-500 text-center py-4">Loading data...</p>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">Edit Buku</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="font-semibold block">Judul Buku</label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm({...form, title: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Author */}
        <div>
          <label className="font-semibold block">Penulis</label>
          <input
            type="text"
            value={form.author}
            onChange={(e) => setForm({...form, author: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold block">Deskripsi</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({...form, description: e.target.value})}
            className="w-full border p-2 rounded-lg"
            rows="4"
          />
        </div>

        {/* Stock */}
        <div>
          <label className="font-semibold block">Stok</label>
          <input
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => setForm({...form, stock: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Cover Upload */}
        <div>
          <label className="font-semibold block">Cover Buku</label>

          {/* Preview */}
          {form.cover && (
            <img
              src={newCover ? URL.createObjectURL(newCover) : form.cover}
              alt="Cover"
              className="w-32 h-40 object-cover rounded-lg border mb-2"
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setNewCover(e.target.files[0])}
            className="w-full border p-2 rounded-lg"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-xl w-full hover:bg-blue-700 font-semibold"
        >
          Update Buku
        </button>
      </form>
    </div>
  );
}
