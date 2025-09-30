import React, { useEffect, useState } from "react";
import BootcampCard from "../components/BootcampCard";
import { fetchBootcamps } from "../services/api";
import { removeToken } from "../services/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [bootcamps, setBootcamps] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBootcamps().then(data => setBootcamps(data));
  }, []);

  const handleLogout = () => {
    removeToken();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-200 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-600 transition"
        >
          Cerrar Sesión
        </button>
      </div>

      {bootcamps.length === 0 ? (
        <p>Cargando bootcamps...</p>
      ) : (
        bootcamps.map((b) => <BootcampCard key={b.id} bootcamp={b} />)
      )}
    </div>
  );
}
