// src/pages/Landing.jsx
import React, { useEffect, useState } from "react";
import BootcampCard from "../components/BootcampCard";
import { fetchBootcamps } from "../services/api";
import { Link } from "react-router-dom";

export default function Landing() {
  const [bootcamps, setBootcamps] = useState([]);

  useEffect(() => {
    fetchBootcamps()
      .then((data) => {
        if (data.length === 0) {
          setBootcamps([
            [
  { id: 1, title: "Full Stack Web", description: "Aprende frontend y backend.", duration: 12, price: 1200 },
  { id: 2, title: "Frontend React", description: "Especialízate en ReactJS.", duration: 8, price: 800 },
  { id: 3, title: "Backend Node.js", description: "Crea APIs y servidores.", duration: 10, price: 1000 },
]

          ]);
        } else {
          setBootcamps(data);
        }
      })
      .catch(() => {
        setBootcamps([
          { id: 1, title: "Full Stack Web", description: "Aprende frontend y backend.", duration: 12, price: 1200 },
          { id: 2, title: "Frontend React", description: "Especialízate en ReactJS.", duration: 8, price: 800 },
          { id: 3, title: "Backend Node.js", description: "Crea APIs y servidores.", duration: 10, price: 1000 },
        ]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 text-center">
        <h1 className="text-5xl font-extrabold mb-4">¡Bienvenido a Kodigo Bootcamps!</h1>
        <p className="text-xl mb-8">Aprende a programar y acelera tu carrera tech con nuestros cursos intensivos.</p>
        <div className="flex justify-center gap-4">
          <Link to="/register" className="bg-white text-blue-600 py-3 px-8 rounded-lg font-semibold hover:bg-gray-100 transition">
            Registrarse
          </Link>
          <Link to="/login" className="bg-white text-blue-600 py-3 px-8 rounded-lg font-semibold hover:bg-gray-100 transition">
            Iniciar Sesión
          </Link>
        </div>
      </header>

      <section className="py-16 max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Nuestros Bootcamps</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {bootcamps.map((b) => (
            <BootcampCard key={b.id} bootcamp={b} />
          ))}
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>© 2025 Kodigo Bootcamps. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
