import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 🎭 Couleurs des catégories
const categories = {
  "Loup-Garou": "border-red-600",
  "VIP": "border-green-600",
  "Neutre": "border-yellow-600",
};

// 🔥 Détails des rôles
const rolesDetails = {
    "Loup père": { categorie: "Loup-Garou", details: "Une fois dans la partie, il peut infecter un joueur et le transformer en loup-garou." },
    "Loup simple": { categorie: "Loup-Garou", details: "Un loup standard" },
    "Loup noir": { categorie: "Loup-Garou", details: " Chaque nuit, il peut muter un joueur" },
    "Chasseur": { categorie: "VIP", details: "Lorsqu'il meurt, il peut tirer une dernière balle et éliminer un joueur de son choix." },
    "Sorcier": { categorie: "VIP", details: "Peut ressusciter ou tuer" },
    "Salvateur": { categorie: "VIP", details: "Il protège un joueur chaque nuit contre une attaque des Loups-Garous." },
    "Corbeau": { categorie: "VIP", details: "Chaque nuit, il désigne un joueur qui commencera la journée avec deux votes contre lui." },
    "Bouma": { categorie: "VIP", details: "Chaque nuit, il choisit un joueur qui commencera la journée avec -2 votes contre lui." },
    "Voyant": { categorie: "VIP", details: "Chaque nuit, il peut voir le rôle exact d’un joueur de son choix." },
    "Triple faces": { categorie: "VIP", details: "Commence Voyant 🔮 (1ère nuit), devient Sorcier 🧙‍♂️ (2ème nuit), puis reste Chasseur" },
    "Frère 1": { categorie: "VIP", details: "Inséparable de Frère 2 👬, ils se reconnaissent dès le début. Si l’un meurt, l’autre peut tirer sur un joueur par vengeance." },
    "Frère 2": { categorie: "VIP", details: "Inséparable de Frère 1 👬, ils se reconnaissent dès le début. Si l’un meurt, l’autre peut tirer sur un joueur par vengeance." },
    "Simple Villageois": { categorie: "VIP", details: "Un habitant sans pouvoir particulier, mais essentiel pour le vote du village." },
    "Prêtre": { categorie: "VIP", details: "Chaque nuit, il peut discuter secrètement avec un joueur de son choix." },
    "Cupidon": { categorie: "VIP", details: "La 2eme nuit, il lie deux joueurs qui tomberont amoureux et partageront leur destin." },
    "Alien": { categorie: "Neutre", details: "En pleine journée, il peut décider de tomber la nuit. Il doit alors deviner le rôle d’un joueur. S’il a raison, la cible meurt, sinon il a encore deux chances avant de mourir." },
    "Tueur": { categorie: "Neutre", details: "Assassin solitaire, il peut éliminer une cible chaque nuit sans être détecté." },
    "Alchimiste": { categorie: "VIP", details: "Possède une seule potion lui permettant d'éliminer un joueur." },
    "Baby Loup": { categorie: "Loup-Garou", details: "Lorsqu'il meurt, il peut tirer sur un joueur de son choix." },
    "Enfant": { categorie: "Loup-Garou", details: "Choisit un modèle au début de la partie. S'il meurt, l'Enfant rejoint son camp." },
  };

export default function Distribution() {
  const location = useLocation();
  const rolesActuels = location.state?.rolesActuels || [];
  const [joueurs, setJoueurs] = useState([]);
  const [morts, setMorts] = useState([]);
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    const rolesMelanges = [...rolesActuels].sort(() => Math.random() - 0.5);
    const joueursAssignes = rolesMelanges.map((role, index) => ({
      id: index + 1,
      role: role,
      mort: false,
    }));
    setJoueurs(joueursAssignes);
  }, [rolesActuels]);

  const copierRole = (joueur) => {
    if (joueur.mort) return;
    const roleInfo = rolesDetails[joueur.role] || {};
    const text = `Joueur ${joueur.id} : ${joueur.role}\nCatégorie: ${roleInfo.categorie}\nDétails: ${roleInfo.details}`;
    navigator.clipboard.writeText(text);
    setCopied(joueur.id);
    setTimeout(() => setCopied(null), 1000);
  };

  const tuerJoueur = (joueur) => {
    setJoueurs((prev) =>
      prev.map((j) => (j.id === joueur.id ? { ...j, mort: !j.mort } : j))
    );
    setMorts((prev) =>
      prev.some((m) => m.id === joueur.id)
        ? prev.filter((m) => m.id !== joueur.id)
        : [...prev, joueur]
    );
  };

  const copierGameLog = () => {
    const categoriesLog = {
      "Loup-Garou": [],
      "VIP": [],
      "Neutre": [],
    };

    joueurs
      .filter((j) => !j.mort)
      .forEach((j) => {
        const cat = rolesDetails[j.role]?.categorie || "Inconnu";
        if (categoriesLog[cat]) {
          categoriesLog[cat].push(`   - ${j.role}`);
        }
      });

    let logText = `:scroll: Game Log :\n`;
    Object.keys(categoriesLog).forEach((cat) => {
      if (categoriesLog[cat].length > 0) {
        logText += `\n:small_blue_diamond: ${cat} :\n${categoriesLog[cat].join("\n")}\n`;
      }
    });

    navigator.clipboard.writeText(logText);
  };

  const copierMorts = () => {
    if (morts.length === 0) return;
    let text = `:skull: Dead Log :\n`;
    morts.forEach((m) => {
      text += `\n:small_blue_diamond: Joueur ${m.id} - ${m.role}`;
    });
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="relative w-full h-[90vh] overflow-hidden text-white flex flex-col items-center justify-center px-4">
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                  text-center bg-gray-900/80 p-6 rounded-2xl shadow-xl 
                  w-full md:w-[80%] max-w-lg border border-gray-700"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-red-500 tracking-wide mb-4">
          🎭 Distribution des Rôles
        </h2>

        <ul className="space-y-3 max-h-[50vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-900">
          <AnimatePresence>
            {joueurs.map((joueur, index) => {
              const roleInfo = rolesDetails[joueur.role] || {};
              return (
                <motion.li
                  key={index}
                  className={`text-base md:text-lg font-semibold ${
                    joueur.mort ? "line-through opacity-50" : "text-white"
                  } bg-gray-800 px-4 py-3 rounded-lg shadow-md border-l-4 flex flex-col items-start`}
                  style={{ borderColor: categories[roleInfo.categorie] || "gray" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <p className="text-gray-300">
                    {joueur.mort ? "☠️ " : "🧑 "} Joueur {joueur.id}
                  </p>
                  <p className="text-white font-bold">🔹 {joueur.role}</p>
                  <p className="text-sm text-gray-400">
                    {/* {roleInfo.categorie} - {roleInfo.details} */}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <button
                      onClick={() => copierRole(joueur)}
                      className={`px-3 py-1 text-sm ${
                        joueur.mort ? "bg-gray-500 cursor-not-allowed" : "bg-red-700 hover:bg-red-600"
                      } text-white rounded-md shadow-md transition`}
                      disabled={joueur.mort}
                    >
                      {copied === joueur.id ? "✅ Copié !" : "📋 Copier"}
                    </button>
                    <button
                      onClick={() => tuerJoueur(joueur)}
                      className="px-3 py-1 text-sm bg-gray-700 hover:bg-gray-600 text-white rounded-md shadow-md transition"
                    >
                      ☠️ {joueur.mort ? "Réanimer" : "Dead"}
                    </button>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        <div className="space-x-6">
            <button onClick={copierGameLog} className="mt-3 px-6 py-3 bg-red-700 hover:bg-red-800 rounded-lg text-white font-bold shadow-md transition">
            Copier Game Log 📋
            </button>

            <button onClick={copierMorts} disabled={morts.length === 0} className={`mt-3 px-6 py-3 rounded-lg text-white font-bold shadow-md transition ${morts.length > 0 ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-500 cursor-not-allowed"}`}>
            Copier les morts ☠️
            </button>
        </div>
      </motion.div>
      {/* ✅ Boutons d'affichage des nombres de rôles */}
      <div className="fixed bottom-4 w-full flex justify-center gap-4 flex-wrap px-4">
        {[
          { label: "Loups ", count: rolesActuels.filter(role => rolesDetails[role]?.categorie.includes("Loup-Garou")).length, color: "bg-red-700" },
          { label: "VIP ", count: rolesActuels.filter(role => rolesDetails[role]?.categorie.includes("VIP")).length-rolesActuels.filter(role => role === "Simple Villageois").length, color: "bg-green-700" },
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
