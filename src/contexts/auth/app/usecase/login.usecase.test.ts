import { describe, it } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcrypt";

import { LoginUseCase } from "./login.usecase.js";
import { AuthError } from "../../domain/errors/auth.error.js";
import { IAuthRepository } from "../interfaces/auth.repository.interface.js";

describe("LoginUseCase", () => {
    it("autorise la connexion avec les bons identifiants", async () => {
        const hashedPassword = await bcrypt.hash("Sakura123!", 10);

        const user = {
            id: 1,
            username: "Sakura",
            email: "sakura@test.fr",
            password: hashedPassword,
            createdAt: new Date(),
        };

        const repository: IAuthRepository = {
            findByEmail: async () => user,
            createUser: async () => user,
        };

        const useCase = new LoginUseCase(repository);

        const result = await useCase.execute({
            email: "sakura@test.fr",
            password: "Sakura123!",
        });

        assert.equal(result.id, 1);
        assert.equal(result.email, "sakura@test.fr");
    });

    it("refuse un mot de passe incorrect", async () => {
        const hashedPassword = await bcrypt.hash("Sakura123!", 10);

        const user = {
            id: 1,
            username: "Sakura",
            email: "sakura@test.fr",
            password: hashedPassword,
            createdAt: new Date(),
        };

        const repository: IAuthRepository = {
            findByEmail: async () => user,
            createUser: async () => user,
        };

        const useCase = new LoginUseCase(repository);

        await assert.rejects(
            () => useCase.execute({
                email: "sakura@test.fr",
                password: "MauvaisMotDePasse",
            }),
            (error: unknown) => {
                assert.ok(error instanceof AuthError);
                return true;
            }
        );
    });
});
