import React from "react";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import KoleksiBook from "../../components/KoleksiBook";
import Footer from "../../components/Footer";

function KatalogBook() {
  return (
    <div className="min-h-screen bg-gray-100">
      <section className="max-w-7xl mx-auto px-4 py-12 pt-24">
        <p className="text-gray-600 text-center">
          "Selamat datang di halaman katalog buku perpustakaan kami. Di sini
          Anda dapat menemukan berbagai judul buku dari beragam kategori yang
          dapat Anda baca dan pinjam untuk menunjang aktivitas belajar maupun
          menambah wawasan."
        </p>
        <KoleksiBook />
      </section>
      <Footer />
    </div>
  );
}

export default KatalogBook;
