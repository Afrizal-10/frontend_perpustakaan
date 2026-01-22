import React, {useEffect, useState} from "react";
import axios from "axios";
import {MdClose} from "react-icons/md";
import {createPortal} from "react-dom";
import BookingFormModal from "./BookingFormModal";
import BookRating from "./BookRating";
import RatingForm from "./RatingForm";
// import BookRating from "./BookRating"; // nanti aktifkan kalau rating sudah siap

export default function DetailBookModal({bookId, onClose}) {
  const token = localStorage.getItem("token");
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    if (!bookId) return;

    const fetchBook = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/books/${bookId}`,
          {
            headers: {Authorization: `Bearer ${token}`},
          }
        );
        setBook(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [bookId, token]);

  if (!bookId) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
      {/* MODAL */}
      <div
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl
                   max-h-[90vh] flex flex-col animate-scaleIn relative"
      >
        {/* HEADER (STICKY) */}
        <div
          className="flex justify-between items-center px-6 py-4 border-b
                        sticky top-0 bg-white z-20"
        >
          <h2 className="text-xl font-bold">Detail Buku</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <MdClose size={26} className="text-gray-600 hover:text-red-500" />
          </button>
        </div>

        {/* CONTENT (SCROLLABLE) */}
        <div className="overflow-y-auto flex-1">
          {loading ? (
            <p className="text-center py-10 text-gray-500">Loading...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
              {/* COVER */}
              <img
                src={
                  book.coverUrl ||
                  "https://via.placeholder.com/300x400?text=No+Cover"
                }
                alt={book.title}
                className="w-full h-[380px] object-cover rounded-2xl shadow"
              />

              {/* DETAIL */}
              <div className="md:col-span-2">
                <h3 className="text-3xl font-bold mb-2">{book.title}</h3>
                <p className="text-gray-600 mb-3">Penulis: {book.author}</p>

                <span className="inline-block mb-4 bg-blue-100 text-gray-800 px-4 py-1 rounded-full font-semibold">
                  Stok: {book.stock}
                </span>

                <h4 className="font-semibold mb-1">Deskripsi</h4>
                <p className="text-gray-700 leading-relaxed mb-6">
                  {book.description || "Tidak ada deskripsi."}
                </p>
                <div className="mb-6">
                  <BookRating bookId={book._id} />
                  <RatingForm bookId={book._id} onSuccess={() => {}} />
                </div>
                <button
                  onClick={() => setShowBooking(true)}
                  className="bg-gray-800 text-white px-6 py-3 rounded-xl
                             font-semibold hover:bg-gray-700 transition"
                >
                  Pinjam Buku
                </button>

                {showBooking && (
                  <BookingFormModal
                    bookId={book._id}
                    bookTitle={book.title}
                    onClose={() => setShowBooking(false)}
                    onSuccess={() => console.log("refresh")}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
