import db from "./index";
import { users } from "./schema";

const userData = [
  { name: "Alice Martin", username: "alice_m", email: "alice@example.com", age: 28, city: "Paris" },
  { name: "Bob Dupont", username: "bob_d", email: "bob@example.com", age: 32, city: "Lyon" },
  { name: "Claire Moreau", username: "claire_m", email: "claire@example.com", age: 25, city: "Marseille" },
  { name: "David Bernard", username: "david_b", email: "david@example.com", age: 29, city: "Toulouse" },
  { name: "Emma Petit", username: "emma_p", email: "emma@example.com", age: 31, city: "Nice" },
  { name: "Felix Roux", username: "felix_r", email: "felix@example.com", age: 27, city: "Nantes" },
  { name: "Grace Simon", username: "grace_s", email: "grace@example.com", age: 24, city: "Strasbourg" },
  { name: "Hugo Michel", username: "hugo_m", email: "hugo@example.com", age: 33, city: "Montpellier" },
  { name: "Iris Leroy", username: "iris_l", email: "iris@example.com", age: 26, city: "Bordeaux" },
  { name: "Jules Moreau", username: "jules_m", email: "jules@example.com", age: 30, city: "Lille" },
  { name: "Karine Blanc", username: "karine_b", email: "karine@example.com", age: 28, city: "Rennes" },
  { name: "Louis Garcia", username: "louis_g", email: "louis@example.com", age: 35, city: "Reims" },
  { name: "Marie Dubois", username: "marie_d", email: "marie@example.com", age: 22, city: "Le Havre" },
  { name: "Nicolas Faure", username: "nicolas_f", email: "nicolas@example.com", age: 29, city: "Saint-Étienne" },
  { name: "Olivia Girard", username: "olivia_g", email: "olivia@example.com", age: 27, city: "Toulon" },
  { name: "Pierre Morel", username: "pierre_m", email: "pierre@example.com", age: 31, city: "Grenoble" },
  { name: "Quentin Andre", username: "quentin_a", email: "quentin@example.com", age: 26, city: "Dijon" },
  { name: "Rose Mercier", username: "rose_m", email: "rose@example.com", age: 24, city: "Angers" },
  { name: "Samuel Lefebvre", username: "samuel_l", email: "samuel@example.com", age: 32, city: "Villeurbanne" },
  { name: "Tina Rousseau", username: "tina_r", email: "tina@example.com", age: 28, city: "Aix-en-Provence" },
  { name: "Ugo Clement", username: "ugo_c", email: "ugo@example.com", age: 25, city: "Brest" },
  { name: "Valerie Joly", username: "valerie_j", email: "valerie@example.com", age: 30, city: "Limoges" },
  { name: "William Roy", username: "william_r", email: "william@example.com", age: 29, city: "Tours" },
  { name: "Xavier Caron", username: "xavier_c", email: "xavier@example.com", age: 27, city: "Amiens" },
  { name: "Yasmine Guerin", username: "yasmine_g", email: "yasmine@example.com", age: 23, city: "Metz" },
  { name: "Zacharie Muller", username: "zacharie_m", email: "zacharie@example.com", age: 34, city: "Besançon" },
  { name: "Amélie Bonnet", username: "amelie_b", email: "amelie@example.com", age: 26, city: "Orléans" },
  { name: "Bastien Dupuis", username: "bastien_d", email: "bastien@example.com", age: 28, city: "Mulhouse" },
  { name: "Camille Fontaine", username: "camille_f", email: "camille@example.com", age: 25, city: "Rouen" },
  { name: "Damien Chevalier", username: "damien_c", email: "damien@example.com", age: 31, city: "Nancy" },
  { name: "Elise Gauthier", username: "elise_g", email: "elise@example.com", age: 27, city: "Argenteuil" },
  { name: "Fabien Perrin", username: "fabien_p", email: "fabien@example.com", age: 29, city: "Montreuil" },
  { name: "Gabrielle Morin", username: "gabrielle_m", email: "gabrielle@example.com", age: 24, city: "Caen" },
  { name: "Henri Barbier", username: "henri_b", email: "henri@example.com", age: 33, city: "Saint-Denis" },
  { name: "Inès Brun", username: "ines_b", email: "ines@example.com", age: 22, city: "Nîmes" },
  { name: "Julien Dufour", username: "julien_d", email: "julien@example.com", age: 30, city: "Clermont-Ferrand" },
];

const seedUsers = () => {
  return db.insert(users).values(userData)
    .then(() => console.log("✅ 36 users seeded successfully"))
    .catch((err) => console.error("❌ Seed failed:", err));
};

if (true) {
  seedUsers()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}

export { seedUsers };