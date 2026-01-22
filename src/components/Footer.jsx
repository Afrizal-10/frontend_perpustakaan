import React from "react";

function Footer() {
  return (
    <div>
      <footer className="bg-gray-900 text-gray-200 mt-16 pt-12 pb-6">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-xl font-semibold mb-3">Perpustakaan Afrizal</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Menyediakan koleksi buku, jurnal, e-book, dan layanan digital
              untuk mendukung kegiatan akademik mahasiswa serta dosen.
            </p>
          </div>

          {/* NAVIGASI */}
          <div>
            <h3 className="text-xl font-semibold mb-3">Navigasi</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white transition cursor-pointer">
                Home
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Buku
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Layanan
              </li>
              <li className="hover:text-white transition cursor-pointer">
                Contact
              </li>
            </ul>
          </div>

          {/* KONTAK */}
          <div>
            <h3 className="text-xl font-semibold mb-3">Kontak</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: adijuliyantoafrizal10@gmail.com</li>
              <li>Telepon: (+62) 821-3358-1984</li>
              <li>Alamat: Jl. Pendidikan No. 88, Kota Ilmu</li>
            </ul>
          </div>
        </div>

        {/* GARIS PEMISAH */}
        <div className="border-t border-gray-700 mt-10 pt-5 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Perpustakaan Afrizal — Semua Hak Dilindungi
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
