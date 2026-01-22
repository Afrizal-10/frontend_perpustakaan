import React, {useState} from "react";
import axios from "axios";
import {MdClose} from "react-icons/md";

export default function BookingFormModal({
  bookId,
  bookTitle,
  onClose,
  onSuccess,
}) {
  const token = localStorage.getItem("token");

  const [startDate, setStartDate] = useState("");
  const [duration, setDuration] = useState("7 hari");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!startDate || !duration) {
      alert("Tanggal pinjam dan durasi wajib diisi");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `http://localhost:5000/api/booking/${bookId}`,
        {
          startDate,
          duration,
          note,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Booking berhasil dikirim, menunggu persetujuan admin");
      onSuccess?.(); // optional refresh
      onClose();
    } catch (error) {
      alert(error.response?.data?.message || "Gagal membuat booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl animate-scaleIn">
        {/* HEADER */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-bold">Form Booking Buku</h2>
          <button onClick={onClose}>
            <MdClose size={24} className="text-gray-500 hover:text-red-500" />
          </button>
        </div>

        {/* BODY */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* BOOK */}
          <div>
            <label className="block text-sm font-semibold mb-1">Buku</label>
            <input
              type="text"
              value={bookTitle}
              disabled
              className="w-full bg-gray-100 border rounded-xl px-4 py-2 text-gray-600"
            />
          </div>

          {/* START DATE */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Tanggal Pinjam
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded-xl px-4 py-2 focus:ring focus:outline-none"
              required
            />
          </div>

          {/* DURATION */}
          <div>
            <label className="block text-sm font-semibold mb-1">Durasi</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full border rounded-xl px-4 py-2 focus:ring focus:outline-none"
            >
              <option value="3 hari">3 hari</option>
              <option value="7 hari">7 hari</option>
              <option value="14 hari">14 hari</option>
            </select>
          </div>

          {/* NOTE */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Catatan (opsional)
            </label>
            <textarea
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Contoh: Untuk tugas mata kuliah..."
              className="w-full border rounded-xl px-4 py-2 focus:ring focus:outline-none"
            />
          </div>

          {/* ACTION */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-xl border hover:bg-gray-100"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 rounded-xl bg-gray-800 text-white font-semibold hover:bg-gray-700 disabled:opacity-50"
            >
              {loading ? "Memproses..." : "Kirim Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
