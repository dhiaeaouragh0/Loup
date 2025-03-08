const rolesDetails = {
    "Loup père": { categorie: "Loup-Garou", details: "Chef des loups" },
    "Loup simple": { categorie: "Loup-Garou", details: "Un loup standard" },
    "Loup noir": { categorie: "Loup-Garou", details: "Un loup spécial" },
    "Chasseur": { categorie: "Village 1", details: "Peut tuer une personne avant de mourir" },
    "Sorcier": { categorie: "Village 1", details: "Peut ressusciter ou tuer" },
    "Salvateur": { categorie: "Village 1", details: "Protège une personne chaque nuit" },
    "Corbeau": { categorie: "Village 1", details: "Accuse quelqu’un chaque nuit" },
    "Bouma": { categorie: "Village 1", details: "Effet spécial à découvrir" },
    "Voyant": { categorie: "Village 1", details: "Peut voir le rôle d’un joueur" },
    "Triple faces": { categorie: "Village 2", details: "Possède trois identités" },
    "Frère 1": { categorie: "Village 2", details: "Fait partie d’un duo" },
    "Frère 2": { categorie: "Village 2", details: "Fait partie d’un duo" },
    "Simple Villageois": { categorie: "Village 1", details: "N’a aucun pouvoir" },
    "Prêtre": { categorie: "Village 2", details: "Peut bénir quelqu’un" },
    "Cupidon": { categorie: "Village 2", details: "Lie deux personnes amoureuses" },
    "Alien": { categorie: "Neutre", details: "Un rôle mystérieux" },
    "Tueur": { categorie: "Neutre", details: "Un assassin indépendant" },
    "Alchimiste": { categorie: "Village 2", details: "Mélange des potions" },
    "Baby Loup": { categorie: "Loup-Garou", details: "Un jeune loup" },
    "Enfant": { categorie: "Loup-Garou", details: "Un enfant spécial" },
  };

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


export const getRolesWithDetails = (playerCount) => {
    const selectedRoles = rolesByPlayers[playerCount] || [];
    return selectedRoles.map(role => ({
        nom: role,
        categorie: rolesDetails[role]?.categorie || "Inconnu",
        details: rolesDetails[role]?.details || "Aucune information"
    }));
};