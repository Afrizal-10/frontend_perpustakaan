import React, {useEffect, useState} from "react";
import axios from "axios";
import {FiInbox} from "react-icons/fi";
import {MdVisibility, MdDone, MdDelete} from "react-icons/md";

export default function Pesan() {
  const [pesanList, setPesanList] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPesan = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/contacts", {
          headers: {Authorization: `Bearer ${token}`},
        });

        setPesanList(res.data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetch pesan:", error);
        setLoading(false);
      }
    };

    fetchPesan();
  }, [token]);

  const tandaiDibaca = async (id) => {
    try {
      await axios.put(
        `http://localhost:5000/api/contacts/${id}/read`,
        {},
        {headers: {Authorization: `Bearer ${token}`}}
      );

      setPesanList((prev) =>
        prev.map((p) => (p._id === id ? {...p, status: "dibaca"} : p))
      );
    } catch (error) {
      console.log("Gagal update status:", error);
    }
  };

  // 🔥 DELETE PESAN
  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus pesan ini?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/contacts/${id}`, {
        headers: {Authorization: `Bearer ${token}`},
      });

      setPesanList((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      console.log("Gagal menghapus pesan:", error);
      alert("Gagal menghapus pesan");
    }
  };

  const formatTanggal = (tanggal) => {
    return new Date(tanggal).toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <>
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        Pesan Masuk
      </h2>

      <div className="bg-white rounded-2xl shadow p-6">
        {loading ? (
          <p className="text-center text-gray-500 py-4">Loading pesan...</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3 text-left">Nama</th>
                <th className="p-3 text-left">Pesan</th>
                <th className="p-3 text-left">Waktu</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {pesanList.map((pesan) => (
                <tr className="border-b" key={pesan._id}>
                  <td className="p-3 font-semibold">{pesan.user?.name}</td>

                  <td className="p-3 text-gray-700 line-clamp-2">
                    {pesan.pesan}
                  </td>

                  <td className="p-3 text-sm text-gray-500">
                    {formatTanggal(pesan.createdAt)}
                  </td>

                  <td className="p-3">
                    {pesan.status === "baru" ? (
                      <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-semibold">
                        Baru
                      </span>
                    ) : (
                      <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-semibold">
                        Dibaca
                      </span>
                    )}
                  </td>

                  <td className="p-3 flex gap-3">
                    <button className="bg-gray-700 flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-gray-500 transition font-semibold">
                      <MdVisibility size={18} />
                      Lihat
                    </button>

                    {pesan.status === "baru" && (
                      <button
                        onClick={() => tandaiDibaca(pesan._id)}
                        className="bg-green-600 flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition font-semibold"
                      >
                        <MdDone size={18} />
                        Dibaca
                      </button>
                    )}

                    <button
                      onClick={() => handleDelete(pesan._id)}
                      className="bg-red-600 flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition font-semibold"
                    >
                      <MdDelete size={18} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {pesanList.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center p-4 text-gray-500">
                    Tidak ada pesan masuk
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
