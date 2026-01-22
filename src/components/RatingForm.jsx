import {useEffect, useState} from "react";
import axios from "axios";
import {Star} from "lucide-react";

export default function RatingForm({bookId, onSuccess}) {
  const token = localStorage.getItem("token");

  const [star, setStar] = useState(0);
  const [hoverStar, setHoverStar] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ambil rating user (kalau sudah pernah rating)
  useEffect(() => {
    if (!token || !bookId) return;

    const fetchUserRating = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/ratings/user/${bookId}`,
          {
            headers: {Authorization: `Bearer ${token}`},
          }
        );

        if (res.data) {
          setStar(res.data.star);
          setComment(res.data.comment || "");
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchUserRating();
  }, [bookId, token]);

  // kalau belum login
  if (!token) {
    return (
      <div className="mt-6 p-4 bg-gray-100 rounded-xl text-center text-gray-600">
        Login terlebih dahulu untuk memberikan rating
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (star === 0) {
      setMessage("Silakan pilih rating bintang");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await axios.post(
        "http://localhost:5000/api/ratings",
        {
          bookId,
          star,
          comment,
        },
        {
          headers: {Authorization: `Bearer ${token}`},
        }
      );

      setMessage("Rating berhasil disimpan");
      onSuccess && onSuccess();
    } catch {
      setMessage("Gagal menyimpan rating");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 p-5 border rounded-2xl">
      <h4 className="font-semibold mb-3">Beri Rating Buku</h4>

      {/* STAR */}
      <div className="flex gap-1 mb-3">
        {[1, 2, 3, 4, 5].map((val) => (
          <Star
            key={val}
            size={28}
            className={`cursor-pointer transition ${
              (hoverStar || star) >= val
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
            onMouseEnter={() => setHoverStar(val)}
            onMouseLeave={() => setHoverStar(0)}
            onClick={() => setStar(val)}
          />
        ))}
      </div>

      {/* COMMENT */}
      <textarea
        rows={3}
        placeholder="Tulis komentar (opsional)"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full border rounded-xl p-3 text-sm mb-3 focus:outline-none focus:ring"
      />

      {message && <p className="text-sm mb-2 text-gray-600">{message}</p>}

      <button
        disabled={loading}
        onClick={handleSubmit}
        className="bg-gray-800 text-white px-5 py-2 rounded-xl hover:bg-gray-700 disabled:opacity-50"
      >
        {loading ? "Menyimpan..." : "Simpan Rating"}
      </button>
    </div>
  );
}
