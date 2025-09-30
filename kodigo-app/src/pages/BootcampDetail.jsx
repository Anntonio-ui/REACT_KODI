import React from "react";
import { useNavigate } from "react-router-dom";

export default function BootcampCard({ bootcamp }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:scale-105 hover:shadow-2xl transition transform duration-300">
      <h3 className="text-2xl font-bold mb-2">{bootcamp.title}</h3>
      <p className="text-gray-700 mb-4">{bootcamp.description}</p>
      <p className="text-gray-500 font-medium">Duración: {bootcamp.duration} semanas</p>
      <p className="text-gray-500 font-medium">Precio: ${bootcamp.price}</p>
      <button
        onClick={() => navigate(`/bootcamps/${bootcamp.id}`)}
        className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Ver Detalles
      </button>
    </div>
  );
}
