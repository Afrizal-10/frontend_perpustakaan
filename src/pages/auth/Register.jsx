import React, {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    npm: "",
    fakultas: "",
    prodi: "",
    phone: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/auth/register", form);

      alert("Register berhasil! Silakan login.");
      navigate("/login");
    } catch (error) {
      console.log(error);
      alert(error?.response?.data?.message || "Register gagal");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Daftar Anggota
        </h2>
        <p className="text-gray-500 text-center mb-6 font-light">
          Perpustakaan Digital
        </p>

        <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
          {/* Nama Lengkap */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Nama Lengkap</label>
            <input
              type="text"
              name="name"
              placeholder="Masukkan nama lengkap"
              value={form.name}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* NPM */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">NPM</label>
            <input
              type="text"
              name="npm"
              placeholder="Masukkan NPM"
              value={form.npm}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Fakultas */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Fakultas</label>
            <input
              type="text"
              name="fakultas"
              placeholder="Masukkan fakultas"
              value={form.fakultas}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Prodi */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Program Studi</label>
            <input
              type="text"
              name="prodi"
              placeholder="Masukkan prodi"
              value={form.prodi}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* No Telepon */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">No Telepon</label>
            <input
              type="text"
              name="phone"
              placeholder="Contoh: 0898xxxxxxx"
              value={form.phone}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Masukkan email aktif"
              value={form.email}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Buat password"
              value={form.password}
              onChange={handleChange}
              className="border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl mt-4 shadow font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-all"
          >
            Daftar Sekarang
          </button>
        </form>

        <p className="text-center text-sm mt-4 text-gray-600">
          Sudah punya akun?{" "}
          <a
            href="/login"
            className="text-blue-600 font-semibold hover:underline"
          >
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
