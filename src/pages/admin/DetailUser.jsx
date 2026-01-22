import React, {useEffect, useState} from "react";
import {useParams, useNavigate, Link} from "react-router-dom";
import axios from "axios";
import {
  MdEmail,
  MdPerson,
  MdBadge,
  MdSchool,
  MdPhone,
  MdWork,
} from "react-icons/md";

export default function DetailUser() {
  const {id} = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/users/${id}`, {
          headers: {Authorization: `Bearer ${token}`},
        });
        setUser(res.data);
      } catch (err) {
        console.error("Gagal mengambil data user:", err);
        setError("Gagal mengambil data user");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id, token]);

  if (loading)
    return <p className="text-center py-4 text-gray-500">Loading...</p>;
  if (error) return <p className="text-center py-4 text-red-500">{error}</p>;
  if (!user)
    return (
      <p className="text-center py-4 text-gray-500">User tidak ditemukan</p>
    );

  const fieldStyle =
    "flex items-center gap-2 bg-gray-50 p-3 rounded-xl shadow-inner";

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-3xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
        Detail User
      </h2>

      <div className="flex flex-col gap-4 text-gray-700">
        <div className={fieldStyle}>
          <MdPerson className="text-blue-500" size={24} />
          <span className="font-semibold">Nama:</span> {user.name}
        </div>

        <div className={fieldStyle}>
          <MdEmail className="text-green-500" size={24} />
          <span className="font-semibold">Email:</span> {user.email}
        </div>

        <div className={fieldStyle}>
          <MdWork className="text-purple-500" size={24} />
          <span className="font-semibold">Role:</span> {user.role}
        </div>

        <div className={fieldStyle}>
          <MdBadge className="text-yellow-500" size={24} />
          <span className="font-semibold">NPM:</span> {user.npm}
        </div>

        <div className={fieldStyle}>
          <MdSchool className="text-pink-500" size={24} />
          <span className="font-semibold">Fakultas:</span> {user.fakultas}
        </div>

        <div className={fieldStyle}>
          <MdSchool className="text-indigo-500" size={24} />
          <span className="font-semibold">Prodi:</span> {user.prodi}
        </div>

        <div className={fieldStyle}>
          <MdPhone className="text-red-500" size={24} />
          <span className="font-semibold">No. Telp:</span> {user.phone}
        </div>
      </div>

      <div className="mt-6 flex gap-4 justify-center">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-xl font-semibold transition"
        >
          Kembali
        </button>

        <Link
          to={`/admin/edit-users/${user._id}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-semibold transition"
        >
          Edit
        </Link>
      </div>
    </div>
  );
}
