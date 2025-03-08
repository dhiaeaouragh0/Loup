import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

// 🔥 Liste des rôles par nombre de joueurs
const rolesByPlayers = {
  7: ["Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Simple Villageois", "Simple Villageois"],
  8: ["Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  9: ["Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Simple Villageois", "Simple Villageois"],
  10: ["Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  11: ["Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  12: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  13: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  14: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  15: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  16: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Simple Villageois", "Simple Villageois", "Simple Villageois"],
  17: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois"],
  18: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois", "Prêtre"],
  19: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois", "Prêtre", "Baby Loup"],
  20: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois", "Prêtre", "Baby Loup", "Tueur"],
  21: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois", "Prêtre", "Baby Loup", "Tueur", "Alchimiste"],
  22: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois", "Prêtre", "Baby Loup", "Tueur", "Alchimiste", "Simple Villageois"],
  23: ["Loup père", "Loup simple", "Loup noir", "Chasseur", "Sorcier", "Salvateur", "Corbeau", "Bouma", "Voyant", "Cupidon", "Alien", "Triple faces", "Enfant", "Frère 1", "Frère 2", "Simple Villageois", "Simple Villageois", "Prêtre", "Baby Loup", "Tueur", "Alchimiste", "Simple Villageois", "Simple Villageois"]
};

// 🔥 Détails des rôles
const rolesDetails = {
  "Loup père": { categorie: "Loup-Garou", details: "Une fois dans la partie, il peut infecter un joueur et le transformer en loup-garou." },
  "Loup simple": { categorie: "Loup-Garou", details: "Un loup standard" },
  "Loup noir": { categorie: "Loup-Garou", details: " Chaque nuit, il peut muter un joueur" },
  "Chasseur": { categorie: "Village 1", details: "Lorsqu'il meurt, il peut tirer une dernière balle et éliminer un joueur de son choix." },
  "Sorcier": { categorie: "Village 1", details: "Peut ressusciter ou tuer" },
  "Salvateur": { categorie: "Village 1", details: "Il protège un joueur chaque nuit contre une attaque des Loups-Garous." },
  "Corbeau": { categorie: "Village 1", details: "Chaque nuit, il désigne un joueur qui commencera la journée avec deux votes contre lui." },
  "Bouma": { categorie: "Village 1", details: "Chaque nuit, il choisit un joueur qui commencera la journée avec -2 votes contre lui." },
  "Voyant": { categorie: "Village 1", details: "Chaque nuit, il peut voir le rôle exact d’un joueur de son choix." },
  "Triple faces": { categorie: "Village 2", details: "Commence Voyant 🔮 (1ère nuit), devient Sorcier 🧙‍♂️ (2ème nuit), puis reste Chasseur" },
  "Frère 1": { categorie: "Village 2", details: "Inséparable de Frère 2 👬, ils se reconnaissent dès le début. Si l’un meurt, l’autre peut tirer sur un joueur par vengeance." },
  "Frère 2": { categorie: "Village 2", details: "Inséparable de Frère 1 👬, ils se reconnaissent dès le début. Si l’un meurt, l’autre peut tirer sur un joueur par vengeance." },
  "Simple Villageois": { categorie: "Village 1", details: "Un habitant sans pouvoir particulier, mais essentiel pour le vote du village." },
  "Prêtre": { categorie: "Village 2", details: "Chaque nuit, il peut discuter secrètement avec un joueur de son choix." },
  "Cupidon": { categorie: "Village 2", details: "La 2eme nuit, il lie deux joueurs qui tomberont amoureux et partageront leur destin." },
  "Alien": { categorie: "Neutre", details: "En pleine journée, il peut décider de tomber la nuit. Il doit alors deviner le rôle d’un joueur. S’il a raison, la cible meurt, sinon il a encore deux chances avant de mourir." },
  "Tueur": { categorie: "Neutre", details: "Assassin solitaire, il peut éliminer une cible chaque nuit sans être détecté." },
  "Alchimiste": { categorie: "Village 2", details: "Possède une seule potion lui permettant d'éliminer un joueur." },
  "Baby Loup": { categorie: "Loup-Garou", details: "Lorsqu'il meurt, il peut tirer sur un joueur de son choix." },
  "Enfant": { categorie: "Loup-Garou", details: "Choisit un modèle au début de la partie. S'il meurt, l'Enfant rejoint son camp." },
};

export default function Roles() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const nombreJoueurs = location.state?.players || 7; // Valeur par défaut

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const categories = {
    "Loup-Garou": "text-red-500",
    "Village 1": "text-green-500",
    "Village 2": "text-blue-500",
    "Neutre": "text-yellow-500",
  };

  // ✅ Calculer les nombres de rôles
  const rolesActuels = rolesByPlayers[nombreJoueurs] || [];
  const totalLoups = rolesActuels.filter(role => rolesDetails[role]?.categorie === "Loup-Garou").length;
  const totalVillageois = rolesActuels.filter(role => 
    rolesDetails[role]?.categorie?.startsWith("Village") && role !== "Simple Villageois"
  ).length;
  const totalSimplesVillageois = rolesActuels.filter(role => role === "Simple Villageois").length;
  const totalNeutres = rolesActuels.filter(role => rolesDetails[role]?.categorie === "Neutre").length;

  return (
    <div className="relative w-full h-[90vh] overflow-hidden text-white flex flex-col items-center justify-center px-4">
      {/* ✅ Affichage des rôles actuels avec animation */}
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                    text-center bg-gray-900/80 p-6 rounded-2xl shadow-xl 
                    w-full md:w-[80%] max-w-lg border border-gray-700"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* 🎭 Titre des rôles */}
          <h2 className="text-2xl md:text-3xl font-extrabold text-red-500 tracking-wide mb-4">
            🎭 Rôles Actuels
          </h2>

          {/* 📜 Liste des rôles */}
          <ul className="space-y-2 max-h-[50vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
            <AnimatePresence>
              {rolesActuels.map((role, index) => (
                <motion.li
                  key={index}
                  className="text-base md:text-lg font-semibold text-white bg-gray-800 
                            px-4 py-2 rounded-lg shadow-md border-l-4"
                  style={{ borderColor: categories[rolesDetails[role]?.categorie] || "gray" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {role}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <button 
            onClick={() => navigate("/distribution", { state: { rolesActuels } })} 
            className="px-6 py-3 bg-red-700 hover:bg-red-800 rounded-lg text-white font-bold shadow-md transition-all mt-3"
          >
            Distribuer les rôles 🎲
          </button>
        </motion.div>

        

      
      {/* ✅ Menu des catégories */}
      {isMobile ? (
        <div className="fixed top-20 right-4 z-50">
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-3 bg-gray-800 rounded-lg shadow-lg">
            ROLES ☰
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                className="absolute top-16 right-0 w-48 bg-gray-900 p-4 rounded-lg shadow-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {Object.keys(categories).map((category) => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(selectedCategory === category ? null : category);
                      setMenuOpen(false);
                    }}
                    className="block w-full px-4 py-2 text-left hover:bg-gray-700 rounded-md"
                  >
                    {category}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div className="fixed top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-50"
          animate={{ right: selectedCategory ? 260 : 16 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
        >
          {Object.keys(categories).map((category) => (
            <button key={category} onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
              className={`px-4 py-2 w-36 font-bold rounded-lg shadow-lg transition-all duration-300 ${
                selectedCategory === category ? "bg-red-700" : "bg-gray-800 hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>
      )}

      {/* ✅ Liste des rôles */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div className="fixed top-16 right-0 h-full w-64 bg-gray-900/90 p-6 shadow-xl overflow-y-auto z-40"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
          >
            <button onClick={() => setSelectedCategory(null)} className="absolute top-18 md:top-8 right-4 text-gray-400 hover:text-white">
              ✖
            </button>
            <h3 className={`text-2xl font-bold mb-4 mt-10 md:mt-0 ${categories[selectedCategory]}`}>
              {selectedCategory}
            </h3>
            <ul>
              {Object.entries(rolesDetails)
                .filter(([_, role]) => role.categorie === selectedCategory)
                .map(([name, role]) => {
                  const isSelected = rolesActuels?.includes(name);
                  return (
                    <li key={name} className={`mb-2 p-2 bg-gray-800 rounded-lg shadow-md transition-all ${
                      isSelected ? "border-2 border-red-500" : ""
                    }`}>
                      <p className="font-semibold">{name}</p>
                    </li>
                  );
                })}
            </ul>
            
          </motion.div>
        )}
      </AnimatePresence>

      
      {/* ✅ Boutons d'affichage des nombres de rôles */}
      <div className="fixed bottom-4 w-full flex justify-center gap-4 flex-wrap px-4">
        {[
          { label: "Loups ", count: rolesActuels.filter(role => rolesDetails[role]?.categorie.includes("Loup-Garou")).length, color: "bg-red-700" },
          { label: "VIP ", count: rolesActuels.filter(role => rolesDetails[role]?.categorie.includes("Village")).length-rolesActuels.filter(role => role === "Simple Villageois").length, color: "bg-green-700" },
          { label: "SV ", count: rolesActuels.filter(role => role === "Simple Villageois").length, color: "bg-gray-700" },
          { label: "SOLO ", count: rolesActuels.filter(role => rolesDetails[role]?.categorie === "Neutre").length, color: "bg-yellow-700" },
        ].map(({ label, count, color }) => (
          <button key={label} className={`px-4 py-2 rounded-lg text-white font-bold shadow-md ${color} min-w-[120px]`}>
            {label}: {count}
          </button>
        ))}
      </div>
      
    </div>
    
  );
}
