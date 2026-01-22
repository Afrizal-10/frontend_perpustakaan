import React, {useEffect, useState} from "react";
import axios from "axios";
import {BookOpenCheck} from "lucide-react";

export default function BorrowList() {
  const [borrows, setBorrows] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  /* ================= FETCH DATA ================= */
  const fetchBorrows = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/borrow", {
        headers: {Authorization: `Bearer ${token}`},
      });

      // tampilkan hanya yang masih dipinjam
      const active = res.data.filter((b) => b.status === "dipinjam");
      setBorrows(active);
    } catch (err) {
      console.error("Gagal mengambil data borrow", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBorrows();
  }, []);

  /* ================= RETURN BOOK ================= */
  const returnBook = async (id) => {
    if (!window.confirm("Yakin buku sudah dikembalikan?")) return;

    try {
      await axios.put(
        `http://localhost:5000/api/borrow/${id}/return`,
        {},
        {headers: {Authorization: `Bearer ${token}`}}
      );
      fetchBorrows(); // refresh list setelah dikembalikan
    } catch (err) {
      alert("Gagal mengembalikan buku");
      console.error(err);
    }
  };

  /* ================= UTIL ================= */
  const getDuration = (borrowDate) => {
    const start = new Date(borrowDate);
    const now = new Date();
    const diff = Math.ceil((now - start) / (1000 * 60 * 60 * 24));
    return diff < 1 ? 1 : diff;
  };

  /* ================= RENDER ================= */
  if (loading) {
    return <p className="text-gray-500">Loading peminjaman...</p>;
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold mb-6">Peminjaman Aktif</h2>

      {borrows.length === 0 ? (
        <p className="text-gray-500">Tidak ada peminjaman aktif</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">Nama</th>
                <th className="p-3">NPM</th>
                <th className="p-3">Buku</th>
                <th className="p-3">Tgl Pinjam</th>
                <th className="p-3">Durasi</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {borrows.map((b) => (
                <tr key={b._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{b.user?.name}</td>
                  <td className="p-3">{b.user?.npm}</td>
                  <td className="p-3">{b.book?.title}</td>
                  <td className="p-3">
                    {new Date(b.borrowDate).toLocaleDateString()}
                  </td>
                  <td className="p-3">
                    {b.duration ? b.duration : getDuration(b.borrowDate)} hari
                  </td>
                  <td className="p-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                      {b.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => returnBook(b._id)}
                      className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"
                    >
                      <BookOpenCheck size={18} />
                      Kembalikan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
