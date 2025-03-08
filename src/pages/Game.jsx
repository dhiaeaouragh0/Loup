import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Game() {
  const [players, setPlayers] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    setPlayers(value);

    if (value < 7 || value > 23) {
      setError("Le nombre de joueurs doit être entre 7 et 23.");
    } else {
      setError("");
    }
  };

  const handleNext = () => {
    if (players >= 7 && players <= 23) {
      navigate("/roles", { state: { players } }); // Envoie la variable à la prochaine page
    }
  };

  return (
    <div className="relative w-full h-[90vh] overflow-hidden text-white flex flex-col items-center justify-center px-4">
      <motion.h1
        className="text-3xl sm:text-5xl font-bold text-red-600 mb-6 text-center"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Combien de joueurs participeront ?
      </motion.h1>

      <motion.input
        type="number"
        value={players}
        onChange={handleChange}
        min="7"
        max="23"
        className="w-32 text-center p-2 text-lg text-black rounded-lg shadow-lg border-2 border-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
        placeholder="7 - 23"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
      />

      {error && <p className="text-red-500 mt-2">{error}</p>}

      <motion.button
        onClick={handleNext}
        className={`mt-6 px-6 py-3 text-lg font-bold rounded-lg shadow-lg transition-all border-2 ${
          players >= 7 && players <= 23
            ? "bg-red-700 hover:bg-red-900 border-transparent hover:border-red-500"
            : "bg-gray-700 cursor-not-allowed"
        }`}
        disabled={players < 7 || players > 23}
      >
        Suivant
      </motion.button>
    </div>
  );
}
