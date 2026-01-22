import React, {useEffect, useState} from "react";
import axios from "axios";
import {Search, Trash2} from "lucide-react";

function RiwayatPeminjaman() {
  const [borrows, setBorrows] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  useEffect(() => {
    const fetchBorrows = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          "http://localhost:5000/api/borrow/history",
          {
            headers: {Authorization: `Bearer ${token}`},
          }
        );
        setBorrows(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchBorrows();
  }, []); // ✅ ESLint DIAM

  // 🔍 Search
  const filteredBorrows = borrows.filter(
    (item) =>
      item.user?.name.toLowerCase().includes(search.toLowerCase()) ||
      item.user?.npm?.includes(search) ||
      item.book?.title.toLowerCase().includes(search)
  );

  // 📄 Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentData = filteredBorrows.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBorrows.length / itemsPerPage);

  // 🗑 Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin mau hapus riwayat ini?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`http://localhost:5000/api/borrow/${id}`, {
        headers: {Authorization: `Bearer ${token}`},
      });

      // refresh data
      setBorrows((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Riwayat Peminjaman</h1>

        {/* SEARCH */}
        <div className="relative w-72">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Cari nama / NPM / buku..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-3 py-2 border rounded-lg"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-3 text-left">Nama</th>
              <th className="px-4 py-3 text-left">NPM</th>
              <th className="px-4 py-3 text-left">Buku</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  Data kosong
                </td>
              </tr>
            ) : (
              currentData.map((item) => (
                <tr key={item._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{item.user?.name}</td>
                  <td className="px-4 py-3">{item.user?.npm}</td>
                  <td className="px-4 py-3">{item.book?.title}</td>
                  <td className="px-4 py-3">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">
                      Dikembalikan
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="inline-flex items-center gap-1 bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-red-600"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-2 mt-6">
        {Array.from({length: totalPages}, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-3 py-1 rounded border ${
              currentPage === page
                ? "bg-gray-500 text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
}

export default RiwayatPeminjaman;
