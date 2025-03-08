import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  const [fogOpacity, setFogOpacity] = useState(0.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setFogOpacity((prev) => (prev === 0.5 ? 0.7 : 0.5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[90vh] overflow-hidden text-white flex flex-col items-center justify-center px-4">

      {/* Contenu centré */}
      <div className="relative z-10 text-center max-w-3xl">
        {/* Titre animé */}
        <motion.h1
          className="text-4xl sm:text-6xl font-extrabold text-red-600 drop-shadow-lg"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Les Loups sont parmi nous...
        </motion.h1>

        {/* Texte d'introduction */}
        <motion.p
          className="mt-4 text-lg sm:text-xl text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Entrez dans le village maudit... Serez-vous un innocent ou un loup prêt à tout pour survivre ?
        </motion.p>

        {/* Bouton de démarrage */}
        <motion.div
          className="mt-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Link
            to="/game"
            className="px-6 py-3 text-lg sm:text-xl font-bold bg-red-700 hover:bg-red-900 text-white rounded-2xl shadow-lg transition-all border-2 border-transparent hover:border-red-500"
          >
            Commencer la partie
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
