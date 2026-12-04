import "reflect-metadata";
import "dotenv/config";

import { db } from "./data-source.js";
import { seedUsers } from "./seed-users.js";
import { seedCharacters } from "./seed-characters.js";

async function runSeed(): Promise<void> {
  try {
    console.log("Initialisation de la connexion à MySQL...");
    await db.initialize();

    console.log("Connexion à MySQL réussie !");
    console.log("\n--- Création des utilisateurs ---");
    await seedUsers();

    console.log("\n--- Création des caractères japonais ---");
    await seedCharacters();

    console.log("\nSeed terminé avec succès !");
  } catch (error) {
    console.error("\nErreur pendant l'exécution du seed :", error);
    process.exitCode = 1;
  } finally {
    if (db.isInitialized) {
      await db.destroy();
      console.log("Connexion à MySQL fermée.");
    }
  }
}

runSeed();