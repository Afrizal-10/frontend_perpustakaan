import React from "react";
import {BookOpen, Target, Users, Building2} from "lucide-react";
import Footer from "./Footer";

export default function AboutSection() {
  return (
    <div>
      <section className="max-w-5xl mx-auto text-center py-20 px-6">
        <h2 className="text-4xl font-bold mb-6 flex items-center justify-center gap-3">
          <Building2 className="w-8 h-8 text-gray-900" /> Tentang Perpustakaan
        </h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          Perpustakaan Afrizal dibangun sebagai pusat sumber informasi dan
          literasi akademik yang bertujuan untuk mendukung kegiatan pendidikan,
          penelitian, dan pengembangan ilmu pengetahuan. Keberadaan perpustakaan
          ini diharapkan mampu menjadi ruang belajar yang nyaman, tertib, dan
          inklusif bagi seluruh civitas akademika.
        </p>
        <p className="text-gray-700 leading-relaxed text-lg mt-4">
          Dengan memanfaatkan teknologi informasi, Perpustakaan Afrizal tidak
          hanya menyediakan koleksi buku cetak, tetapi juga mendukung akses
          terhadap sumber digital seperti e-book dan jurnal ilmiah. Hal ini
          dilakukan agar pengguna dapat memperoleh informasi secara cepat,
          akurat, dan relevan dengan kebutuhan akademik.
        </p>
      </section>

      {/* VISI MISI */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div className="bg-white rounded-2xl shadow-md p-8">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Target className="w-6 h-6 text-gray-900" /> Visi
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Menjadi perpustakaan modern yang unggul dalam pelayanan informasi
              dan literasi, serta berperan aktif dalam mendukung peningkatan
              kualitas pendidikan dan penelitian.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-8">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Users className="w-6 h-6 text-gray-900" /> Misi
            </h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Menyediakan koleksi pustaka yang relevan dan berkualitas</li>
              <li>Mengembangkan layanan perpustakaan berbasis teknologi</li>
              <li>Menciptakan lingkungan belajar yang nyaman dan kondusif</li>
              <li>Meningkatkan budaya literasi di lingkungan akademik</li>
            </ul>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
