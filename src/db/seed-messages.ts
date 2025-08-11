import db from "./index";
import { messages } from "./schema";

const messageData = [
  // User 1 messages
  { content: "Bonjour tout le monde!", userId: 1 },
  { content: "Belle journée aujourd'hui", userId: 1 },
  { content: "Bon weekend à tous", userId: 1 },
  { content: "Comment ça va?", userId: 1 },
  { content: "À plus tard!", userId: 1 },
  
  // User 2 messages
  { content: "Comment allez-vous?", userId: 2 },
  { content: "À bientôt!", userId: 2 },
  { content: "Merci beaucoup", userId: 2 },
  { content: "Excellente idée", userId: 2 },
  { content: "Bonne soirée", userId: 2 },
  
  // User 3 messages
  { content: "Quelqu'un pour un café?", userId: 3 },
  { content: "Félicitations!", userId: 3 },
  { content: "Super travail", userId: 3 },
  { content: "On se voit demain", userId: 3 },
  { content: "Parfait!", userId: 3 },
  
  // User 4 messages
  { content: "Merci pour votre aide", userId: 4 },
  { content: "Très intéressant", userId: 4 },
  { content: "Je suis d'accord", userId: 4 },
  { content: "Bonne chance", userId: 4 },
  { content: "À demain", userId: 4 },
  
  // User 5 messages
  { content: "Excellente présentation", userId: 5 },
  { content: "Bravo pour le projet", userId: 5 },
  { content: "Très bien expliqué", userId: 5 },
  { content: "Merci du partage", userId: 5 },
  { content: "Impressionnant", userId: 5 },
  
  // User 6 messages
  { content: "Nouveau projet en cours", userId: 6 },
  { content: "Ça avance bien", userId: 6 },
  { content: "Besoin d'aide?", userId: 6 },
  { content: "Presque fini", userId: 6 },
  { content: "Mission accomplie", userId: 6 },
  
  // User 7 messages
  { content: "Salut les amis", userId: 7 },
  { content: "Quoi de neuf?", userId: 7 },
  { content: "Super journée", userId: 7 },
  { content: "À la prochaine", userId: 7 },
  { content: "Bonne nuit", userId: 7 },
  
  // User 8 messages
  { content: "Hello everyone", userId: 8 },
  { content: "Great job team", userId: 8 },
  { content: "See you later", userId: 8 },
  { content: "Thanks a lot", userId: 8 },
  { content: "Have a nice day", userId: 8 },
  
  // User 9 messages
  { content: "Réunion à 14h", userId: 9 },
  { content: "N'oubliez pas", userId: 9 },
  { content: "Rappel important", userId: 9 },
  { content: "Merci de confirmer", userId: 9 },
  { content: "À tout à l'heure", userId: 9 },
  
  // User 10 messages
  { content: "Pause déjeuner", userId: 10 },
  { content: "Qui vient manger?", userId: 10 },
  { content: "Restaurant sympa", userId: 10 },
  { content: "On y va?", userId: 10 },
  { content: "C'était délicieux", userId: 10 },
  
  // User 11 messages
  { content: "Formation demain", userId: 11 },
  { content: "Très utile", userId: 11 },
  { content: "J'ai appris beaucoup", userId: 11 },
  { content: "Merci au formateur", userId: 11 },
  { content: "À recommander", userId: 11 },
  
  // User 12 messages
  { content: "Nouveau client", userId: 12 },
  { content: "Très prometteur", userId: 12 },
  { content: "Rendez-vous fixé", userId: 12 },
  { content: "Ça s'annonce bien", userId: 12 },
  { content: "Contrat signé!", userId: 12 },
  
  // User 13 messages
  { content: "Bug corrigé", userId: 13 },
  { content: "Tests passés", userId: 13 },
  { content: "Déploiement OK", userId: 13 },
  { content: "Tout fonctionne", userId: 13 },
  { content: "Bien joué équipe", userId: 13 },
  
  // User 14 messages
  { content: "Vacances bientôt", userId: 14 },
  { content: "Hâte de partir", userId: 14 },
  { content: "Destination choisie", userId: 14 },
  { content: "Valises prêtes", userId: 14 },
  { content: "De retour lundi", userId: 14 },
  
  // User 15 messages
  { content: "Nouveau bureau", userId: 15 },
  { content: "Plus spacieux", userId: 15 },
  { content: "Belle vue", userId: 15 },
  { content: "Bien installé", userId: 15 },
  { content: "Venez voir!", userId: 15 },
  
  // User 16 messages
  { content: "Conférence intéressante", userId: 16 },
  { content: "Beaucoup d'idées", userId: 16 },
  { content: "Networking réussi", userId: 16 },
  { content: "Contacts utiles", userId: 16 },
  { content: "À refaire", userId: 16 },
  
  // User 17 messages
  { content: "Nouvelle version", userId: 17 },
  { content: "Fonctionnalités cool", userId: 17 },
  { content: "Interface améliorée", userId: 17 },
  { content: "Plus rapide", userId: 17 },
  { content: "Mise à jour faite", userId: 17 },
  
  // User 18 messages
  { content: "Réunion productive", userId: 18 },
  { content: "Décisions prises", userId: 18 },
  { content: "Plan d'action clair", userId: 18 },
  { content: "Objectifs définis", userId: 18 },
  { content: "On avance bien", userId: 18 },
  
  // User 19 messages
  { content: "Problème résolu", userId: 19 },
  { content: "Solution trouvée", userId: 19 },
  { content: "Merci à tous", userId: 19 },
  { content: "Travail d'équipe", userId: 19 },
  { content: "Objectif atteint", userId: 19 },
  
  // User 20 messages
  { content: "Weekend productif", userId: 20 },
  { content: "Projets personnels", userId: 20 },
  { content: "Temps bien utilisé", userId: 20 },
  { content: "Satisfait du résultat", userId: 20 },
  { content: "Prêt pour lundi", userId: 20 },
  
  // User 21 messages
  { content: "Nouvelle recrue", userId: 21 },
  { content: "Bienvenue dans l'équipe", userId: 21 },
  { content: "Formation prévue", userId: 21 },
  { content: "Intégration réussie", userId: 21 },
  { content: "Bon élément", userId: 21 },
  
  // User 22 messages
  { content: "Deadline respectée", userId: 22 },
  { content: "Livraison à temps", userId: 22 },
  { content: "Client satisfait", userId: 22 },
  { content: "Qualité au rendez-vous", userId: 22 },
  { content: "Mission réussie", userId: 22 },
  
  // User 23 messages
  { content: "Idée innovante", userId: 23 },
  { content: "Concept original", userId: 23 },
  { content: "Potentiel énorme", userId: 23 },
  { content: "À développer", userId: 23 },
  { content: "Projet lancé", userId: 23 },
  
  // User 24 messages
  { content: "Performance excellente", userId: 24 },
  { content: "Résultats dépassés", userId: 24 },
  { content: "Objectifs atteints", userId: 24 },
  { content: "Félicitations méritées", userId: 24 },
  { content: "Continue comme ça", userId: 24 },
  
  // User 25 messages
  { content: "Collaboration parfaite", userId: 25 },
  { content: "Synergie d'équipe", userId: 25 },
  { content: "Résultat optimal", userId: 25 },
  { content: "Efficacité maximale", userId: 25 },
  { content: "Bravo à tous", userId: 25 },
  
  // User 26 messages
  { content: "Innovation constante", userId: 26 },
  { content: "Amélioration continue", userId: 26 },
  { content: "Évolution positive", userId: 26 },
  { content: "Progrès notable", userId: 26 },
  { content: "Développement réussi", userId: 26 },
  
  // User 27 messages
  { content: "Communication fluide", userId: 27 },
  { content: "Information partagée", userId: 27 },
  { content: "Transparence totale", userId: 27 },
  { content: "Dialogue constructif", userId: 27 },
  { content: "Échange enrichissant", userId: 27 },
  
  // User 28 messages
  { content: "Motivation au top", userId: 28 },
  { content: "Énergie positive", userId: 28 },
  { content: "Enthousiasme contagieux", userId: 28 },
  { content: "Dynamisme exemplaire", userId: 28 },
  { content: "Esprit d'équipe", userId: 28 },
  
  // User 29 messages
  { content: "Créativité débordante", userId: 29 },
  { content: "Imagination fertile", userId: 29 },
  { content: "Originalité remarquable", userId: 29 },
  { content: "Innovation permanente", userId: 29 },
  { content: "Génie créatif", userId: 29 },
  
  // User 30 messages
  { content: "Expertise reconnue", userId: 30 },
  { content: "Compétence avérée", userId: 30 },
  { content: "Savoir-faire unique", userId: 30 },
  { content: "Maîtrise parfaite", userId: 30 },
  { content: "Référence absolue", userId: 30 },
  
  // User 31 messages
  { content: "Leadership naturel", userId: 31 },
  { content: "Vision claire", userId: 31 },
  { content: "Direction efficace", userId: 31 },
  { content: "Guidance précieuse", userId: 31 },
  { content: "Exemple à suivre", userId: 31 },
  
  // User 32 messages
  { content: "Adaptabilité remarquable", userId: 32 },
  { content: "Flexibilité totale", userId: 32 },
  { content: "Polyvalence appréciée", userId: 32 },
  { content: "Versatilité utile", userId: 32 },
  { content: "Capacité d'adaptation", userId: 32 },
  
  // User 33 messages
  { content: "Persévérance payante", userId: 33 },
  { content: "Ténacité exemplaire", userId: 33 },
  { content: "Détermination forte", userId: 33 },
  { content: "Obstination positive", userId: 33 },
  { content: "Résistance admirable", userId: 33 },
  
  // User 34 messages
  { content: "Précision chirurgicale", userId: 34 },
  { content: "Exactitude parfaite", userId: 34 },
  { content: "Rigueur absolue", userId: 34 },
  { content: "Minutie exemplaire", userId: 34 },
  { content: "Perfection atteinte", userId: 34 },
  
  // User 35 messages
  { content: "Efficience maximale", userId: 35 },
  { content: "Productivité optimale", userId: 35 },
  { content: "Rendement excellent", userId: 35 },
  { content: "Performance de pointe", userId: 35 },
  { content: "Résultat exceptionnel", userId: 35 },
  
  // User 36 messages
  { content: "Vision d'avenir", userId: 36 },
  { content: "Perspective prometteuse", userId: 36 },
  { content: "Horizon dégagé", userId: 36 },
  { content: "Futur radieux", userId: 36 },
  { content: "Succès assuré", userId: 36 },
];

const seedMessages = () => {
  return db.insert(messages).values(messageData)
    .then(() => console.log("✅ 180 messages seeded successfully (5 per user)"))
    .catch((err) => console.error("❌ Messages seed failed:", err));
};

if (true) {
  seedMessages()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export { seedMessages };