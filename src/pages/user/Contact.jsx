import React, {useState} from "react";
import axios from "axios";
import {MapPin, Mail, Phone, Clock, Send} from "lucide-react";
import Footer from "../../components/Footer";

export default function Contact() {
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Silakan login terlebih dahulu untuk mengirim pesan");
      return;
    }

    if (!pesan.trim()) {
      alert("Pesan tidak boleh kosong");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "http://localhost:5000/api/contacts",
        {pesan},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPesan("");
      alert("Pesan berhasil dikirim");
    } catch (error) {
      console.log(error);
      alert("Gagal mengirim pesan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <section className="bg-gradient-to-r text-black py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Kontak Kami</h1>
          <p className="text-lg opacity-90">
            Hubungi Perpustakaan Afrizal untuk informasi, saran, atau bantuan
            layanan
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12">
        {/* INFO KONTAK */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Informasi Kontak</h2>

          <div className="space-y-6 text-gray-700">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">Alamat</h4>
                <p>Jl. Pendidikan No. 88, Kota Ilmu, Indonesia</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">Email</h4>
                <p>adijuliyantoafrizal10@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">Telepon</h4>
                <p>(+62) 821-3358-1984</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">Jam Layanan</h4>
                <p>Senin – Jumat, 08.00 – 16.00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Kirim Pesan</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">Pesan</label>
              <textarea
                rows="5"
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                placeholder="Tulis pesan Anda"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 cursor-pointer disabled:bg-gray-400 text-white px-6 py-2 rounded-lg transition"
            >
              <Send className="w-4 h-4" />
              {loading ? "Mengirim..." : "Kirim Pesan"}
            </button>

            {!token && (
              <p className="text-sm text-red-500">
                * Login diperlukan untuk mengirim pesan
              </p>
            )}
          </form>
        </div>
      </section>
      <Footer />
    </div>
  );
}
