import axios from "axios";
import React, {useEffect, useState} from "react";
import DetailBookModal from "../components/DetailBookModal";

function KoleksiBook() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.log(err));
  }, []);

  // FILTER BUKU
  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
        <h3 className="text-3xl font-bold text-gray-800">
          Koleksi Buku Terbaru
        </h3>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Cari judul atau penulis..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 px-4 py-2 rounded-xl border border-gray-300
          focus:outline-none focus:ring-2 focus:ring-gray-800"
        />
      </div>

      {/* LIST BUKU */}
      {filteredBooks.length === 0 ? (
        <p className="text-gray-500">Buku tidak ditemukan</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <div
              key={book._id}
              className="group bg-white rounded-3xl shadow-md overflow-hidden 
              hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
            >
              {/* COVER */}
              <div className="relative w-full h-60 overflow-hidden">
                <img
                  src={book.coverUrl || "https://via.placeholder.com/150"}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40" />
              </div>

              {/* CONTENT */}
              <div className="p-5">
                <h4 className="font-bold text-lg text-gray-800">
                  {book.title}
                </h4>
                <p className="text-gray-600 text-sm">{book.author}</p>

                <button
                  onClick={() => setSelectedBook(book._id)}
                  className="mt-4 w-full bg-gray-800 text-white 
                  px-4 py-2 rounded-xl font-medium
                  hover:bg-gray-700 transition"
                >
                  Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* MODAL */}
      {selectedBook && (
        <DetailBookModal
          bookId={selectedBook}
          onClose={() => setSelectedBook(null)}
        />
      )}
    </div>
  );
}

export default KoleksiBook;
