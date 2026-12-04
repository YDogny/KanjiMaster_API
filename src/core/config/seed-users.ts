import bcrypt from "bcrypt";
import { db } from "./data-source.js";
import { UserEntity } from "../../contexts/user/infra/persistence/typeorm/User.entity.js";

const testUsers = [
  {
    username: "Sakura",
    email: "sakura@test.fr",
    password: "Sakura123!",
  },
  {
    username: "Naruto",
    email: "naruto@test.fr",
    password: "Naruto123!",
  },
  {
    username: "Tanaka",
    email: "tanaka@test.fr",
    password: "Tanaka123!",
  },
];

export async function seedUsers(): Promise<void> {
  const userRepository = db.getRepository(UserEntity);

  for (const user of testUsers) {
    const existingUser = await userRepository.findOne({
      where: { email: user.email },
    });

    if (existingUser) {
      console.log(`Utilisateur ${user.username} déjà présent : ignoré.`);
      continue;
    }

    const hashedPassword = await bcrypt.hash(user.password, 10);

    const newUser = userRepository.create({
      username: user.username,
      email: user.email,
      password: hashedPassword,
    });

    await userRepository.save(newUser);
    console.log(`Utilisateur ${user.username} ajouté.`);
  }
}