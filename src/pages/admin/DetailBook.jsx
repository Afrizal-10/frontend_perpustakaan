import React, {useEffect, useState} from "react";
import axios from "axios";
import {useParams, useNavigate} from "react-router-dom";

export default function DetailBook() {
  const {id} = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`, {
          headers: {Authorization: `Bearer ${token}`},
        });
        setBook(res.data);
      } catch (error) {
        console.log("Error fetching book:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id, token]);

  if (loading) {
    return <p className="text-center py-4 text-gray-500">Loading data...</p>;
  }

  if (!book) {
    return <p className="text-center py-4 text-red-500">Book not found</p>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow">
      <h2 className="text-3xl font-bold mb-4">{book.title}</h2>
      <p className="text-gray-600 mb-2">
        <strong>Author:</strong> {book.author}
      </p>
      <p className="text-gray-600 mb-2">
        <strong>Stock:</strong> {book.stock}
      </p>
      <p className="text-gray-700 mb-4">
        <strong>Description:</strong> {book.description}
      </p>

      {book.coverUrl && (
        <div className="mb-4">
          <img
            src={book.coverUrl}
            alt={book.title}
            className="w-full max-w-xs rounded-lg shadow"
          />
        </div>
      )}

      <button
        onClick={() => navigate("/admin/kelola-books")}
        className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition font-semibold"
      >
        Kembali
      </button>
    </div>
  );
}
