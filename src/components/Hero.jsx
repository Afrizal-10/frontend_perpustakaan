import React from "react";
import perpustakaan from "../assets/perpustakaan.jpg";

export default function Hero() {
  return (
    <section
      className="h-screen w-full bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${perpustakaan})`,
      }}
    >
      <h1 className="text-white text-5xl font-bold text-center">
        Selamat Datang di <br /> Perpustakaan Digital
      </h1>
    </section>
  );
}
