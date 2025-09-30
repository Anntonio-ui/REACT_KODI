// src/components/BootcampCard.jsx
import React from "react";

export default function BootcampCard({ bootcamp }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
      <h3 className="text-xl font-bold mb-2">{bootcamp.title}</h3>
      <p className="mb-2">{bootcamp.description}</p>
      <p className="mb-2">Duración: {bootcamp.duration} semanas</p>
      <p className="mb-4">Precio: ${bootcamp.price}</p>
    </div>
  );
}


