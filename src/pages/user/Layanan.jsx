import React from "react";
import {
  BookOpen,
  ClipboardList,
  UserPlus,
  CheckCircle,
  Settings,
  Building2,
} from "lucide-react";
import Footer from "../../components/Footer";

export default function Layanan() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="text-black py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold mb-4">Layanan Perpustakaan</h1>
          <p className="text-lg opacity-90">
            Informasi layanan, fasilitas, dan alur peminjaman buku di
            Perpustakaan Afrizal
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <Building2 className="w-7 h-7 text-gray-900" /> Fasilitas
        </h2>
        <ul className="grid md:grid-cols-2 gap-6 text-gray-700">
          <li className="bg-white p-6 rounded-xl shadow">
            Ruang baca nyaman dan tenang
          </li>
          <li className="bg-white p-6 rounded-xl shadow">
            Area diskusi mahasiswa
          </li>
          <li className="bg-white p-6 rounded-xl shadow">
            Komputer untuk akses jurnal dan e-book
          </li>
          <li className="bg-white p-6 rounded-xl shadow">
            Akses Wi-Fi untuk menunjang pembelajaran
          </li>
        </ul>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 flex items-center gap-2">
            <ClipboardList className="w-7 h-7 text-gray-900" /> Cara Booking
            Buku
          </h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <UserPlus className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">1. Registrasi Akun</h4>
                <p className="text-gray-600">
                  Pengguna melakukan pendaftaran akun apabila belum memiliki
                  akun perpustakaan.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <BookOpen className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">2. Pilih Buku</h4>
                <p className="text-gray-600">
                  Masuk ke menu buku, pilih buku yang diinginkan, lalu buka
                  halaman detail buku.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <ClipboardList className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">3. Ajukan Peminjaman</h4>
                <p className="text-gray-600">
                  Klik tombol <span className="font-medium">Pinjam</span>, isi
                  formulir peminjaman, kemudian kirim permohonan.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <CheckCircle className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">4. Persetujuan Admin</h4>
                <p className="text-gray-600">
                  Permohonan peminjaman akan diproses oleh admin perpustakaan.
                  Pengguna menunggu hingga status disetujui.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Settings className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-semibold">5. Cek Status Booking</h4>
                <p className="text-gray-600">
                  Status peminjaman dapat dilihat melalui menu Pengaturan atau
                  Riwayat Booking.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
          <p className="text-indigo-800 text-sm leading-relaxed">
            Catatan: Pengguna wajib mengembalikan buku sesuai dengan batas waktu
            yang telah ditentukan. Keterlambatan pengembalian dapat dikenakan
            sanksi sesuai dengan peraturan perpustakaan.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
