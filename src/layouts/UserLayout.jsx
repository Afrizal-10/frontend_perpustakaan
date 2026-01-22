import React from "react";
import {Outlet} from "react-router-dom";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

export default function UserLayout() {
  return (
    <>
      {/* Navbar overlay */}
      <Navbar />

      {/* Hero FULL tanpa padding */}
      <Hero />

      {/* Konten halaman */}
      <main className="relative z-10 bg-white">
        <Outlet />
      </main>
    </>
  );
}
