import React, {useEffect, useState} from "react";
import axios from "axios";
import {useParams, useNavigate} from "react-router-dom";

export default function EditUser() {
  const {id} = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    name: "",
    npm: "",
    fakultas: "",
    prodi: "",
    phone: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);

  // Fetch user by ID
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/${id}`, {
          headers: {Authorization: `Bearer ${token}`},
        });

        setForm({
          name: res.data.name,
          npm: res.data.npm,
          fakultas: res.data.fakultas,
          prodi: res.data.prodi,
          phone: res.data.phone,
          email: res.data.email,
        });
      } catch (error) {
        console.log("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, token]);

  // Handle update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`http://localhost:5000/api/users/${id}`, form, {
        headers: {Authorization: `Bearer ${token}`},
      });

      alert("User berhasil diperbarui!");
      navigate("/admin/kelola-users"); // bisa juga navigate(-1) untuk kembali ke halaman sebelumnya
    } catch (error) {
      console.log("Error updating user:", error);
      alert("Gagal update user.");
    }
  };

  if (loading) {
    return <p className="text-center py-4 text-gray-500">Loading data...</p>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow">
      <h2 className="text-2xl font-bold mb-4">Edit User</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Nama */}
        <div>
          <label className="font-semibold block">Nama Lengkap</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({...form, name: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* NPM */}
        <div>
          <label className="font-semibold block">NPM</label>
          <input
            type="text"
            value={form.npm}
            onChange={(e) => setForm({...form, npm: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Fakultas */}
        <div>
          <label className="font-semibold block">Fakultas</label>
          <input
            type="text"
            value={form.fakultas}
            onChange={(e) => setForm({...form, fakultas: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Prodi */}
        <div>
          <label className="font-semibold block">Program Studi</label>
          <input
            type="text"
            value={form.prodi}
            onChange={(e) => setForm({...form, prodi: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="font-semibold block">No. Telepon</label>
          <input
            type="text"
            value={form.phone}
            onChange={(e) => setForm({...form, phone: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold block">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            className="w-full border p-2 rounded-lg"
            required
          />
        </div>

        {/* Tombol Kembali */}
        <button
          type="button"
          onClick={() => navigate(-1)} // atau navigate("/admin/kelola-users")
          className="bg-gray-300 text-gray-800 py-2 rounded-xl w-full hover:bg-gray-400 font-semibold transition"
        >
          Kembali
        </button>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded-xl w-full hover:bg-blue-700 font-semibold transition"
        >
          Update User
        </button>
      </form>
    </div>
  );
}
