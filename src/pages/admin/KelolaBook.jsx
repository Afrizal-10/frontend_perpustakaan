import React, {useEffect, useState} from "react";
import axios from "axios";
import {Link} from "react-router-dom";
import {MdVisibility, MdEdit, MdDelete, MdAdd} from "react-icons/md";

export default function KelolaBook() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books", {
          headers: {Authorization: `Bearer ${token}`},
        });

        setBooks(res.data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching books:", error);
        setLoading(false);
      }
    };

    fetchBooks();
  }, [token]);

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus buku ini?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`, {
        headers: {Authorization: `Bearer ${token}`},
      });

      // Update list setelah delete
      setBooks(books.filter((b) => b._id !== id));
    } catch (error) {
      console.log("Gagal menghapus buku:", error);
      alert("Gagal menghapus buku!");
    }
  };

  return (
    <>
      <h2 className="text-3xl font-bold mb-6">Kelola Buku</h2>
      {/* Add Buku */}
      <Link
        to="/admin/add-book"
        className="bg-blue-600 text-white px-5 py-2 rounded-xl mb-2 hover:bg-blue-700 transition inline-flex items-center gap-2 font-semibold"
      >
        <MdAdd size={24} />
        Tambah Buku
      </Link>

      <div className="bg-white rounded-2xl shadow p-6">
        {loading ? (
          <p className="text-center text-gray-500 py-4">Loading data...</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-3 text-left">Judul</th>
                <th className="p-3 text-left">Penulis</th>
                <th className="p-3 text-left">Stok</th>
                <th className="p-3 text-left">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr className="border-b" key={book._id}>
                  <td className="p-3">{book.title}</td>
                  <td className="p-3">{book.author}</td>
                  <td className="p-3">{book.stock}</td>
                  <td className="p-3 flex gap-3">
                    <Link
                      to={`/admin/detail-book/${book._id}`}
                      className="bg-gray-700 flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-gray-500 transition font-semibold"
                    >
                      <MdVisibility size={18} />
                      View
                    </Link>
                    <Link
                      to={`/admin/edit-book/${book._id}`}
                      className="bg-yellow-400 flex items-center gap-1 text-black px-3 py-1 rounded-lg hover:bg-yellow-500 transition font-semibold"
                    >
                      <MdEdit size={18} />
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(book._id)}
                      className="bg-red-600 cursor-pointer flex items-center gap-1 text-white px-3 py-1 rounded-lg hover:bg-red-700 transition font-semibold"
                    >
                      <MdDelete size={18} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {books.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4 text-gray-500">
                    Tidak ada buku ditemukan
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
