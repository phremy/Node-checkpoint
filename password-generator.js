// password-generator.js
const generator = require("generate-password");

function generateRandomPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true    // garantit qu'au moins un de chaque type est présent
  });
  return password;
}

const pwd = generateRandomPassword();
console.log("Mot de passe généré :", pwd);
