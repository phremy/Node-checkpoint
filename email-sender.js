// email-sender.js
require("dotenv").config();
const nodemailer = require("nodemailer");

// Récupération des variables d'environnement
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

// Configuration du transporteur
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

// Contenu de l'email
const mailOptions = {
  from: EMAIL_USER,
  to: EMAIL_USER, // tu peux mettre une autre adresse pour tester
  subject: "Test Node.js - Nodemailer",
  text: "Ceci est un test d'envoi d'email depuis Node.js !",
};

// Envoi de l'email
transporter.sendMail(mailOptions, (err, info) => {
  if (err) {
    console.error("Erreur lors de l'envoi :", err);
  } else {
    console.log("Email envoyé :", info.response);
  }
});
