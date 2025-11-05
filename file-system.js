// file-system.js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "welcome.txt");

// Étape 1 : écrire "Hello Node" dans welcome.txt (écrase si existant)
fs.writeFileSync(filePath, "Hello Node", "utf8");
console.log("Fichier 'welcome.txt' créé.");

// Étape 2 : lire le fichier de façon asynchrone et afficher son contenu
fs.readFile(filePath, "utf8", (err, data) => {
  if (err) {
    console.error("Erreur lecture fichier :", err);
    return;
  }
  console.log("Contenu de welcome.txt :", data);
});
