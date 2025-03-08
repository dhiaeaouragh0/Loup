import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Layout({ children }) {
  const [fogOpacity, setFogOpacity] = useState(0.5);

  useEffect(() => {
    const interval = setInterval(() => {
      setFogOpacity((prev) => (prev === 0.5 ? 0.7 : 0.5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-black min-h-screen w-full overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/forest.jpg')] bg-cover bg-center opacity-30" />

      {/* Fog Effect */}
      <motion.div
        className="absolute inset-0 bg-[url('/fog.png')] bg-cover bg-center"
        animate={{ opacity: fogOpacity }}
        transition={{ duration: 3 }}
      />

      {/* Ajout de padding-top pour éviter que le contenu soit caché sous la navbar */}
      <div className="relative z-10 flex flex-col items-center justify-center pt-20">
        {children}
      </div>
    </div>
  );
}
