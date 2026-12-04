import { describe, it } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcrypt";

import { RegisterUseCase } from "./register.usecase.js";
import { AuthError } from "../../domain/errors/auth.error.js";
import { IAuthRepository } from "../interfaces/auth.repository.interface.js";

describe("RegisterUseCase", () => {
    it("crée un utilisateur avec un mot de passe haché", async () => {
        let savedPassword = "";

        const repository: IAuthRepository = {
            findByEmail: async () => null,
            createUser: async (data) => {
                savedPassword = data.password;

                return {
                    id: 1,
                    username: data.username,
                    email: data.email,
                    password: data.password,
                    createdAt: new Date(),
                };
            },
        };

        const useCase = new RegisterUseCase(repository);

        const result = await useCase.execute({
            username: "Sakura",
            email: "sakura@test.fr",
            password: "Sakura123!",
        });

        assert.equal(result.email, "sakura@test.fr");
        assert.notEqual(savedPassword, "Sakura123!");

        const passwordIsValid = await bcrypt.compare(
            "Sakura123!",
            savedPassword
        );

        assert.equal(passwordIsValid, true);
    });

    it("refuse une adresse email déjà utilisée", async () => {
        const existingUser = {
            id: 1,
            username: "Sakura",
            email: "sakura@test.fr",
            password: "hashed-password",
            createdAt: new Date(),
        };

        let createWasCalled = false;

        const repository: IAuthRepository = {
            findByEmail: async () => existingUser,
            createUser: async () => {
                createWasCalled = true;
                throw new Error("Cette méthode ne devrait pas être appelée");
            },
        };

        const useCase = new RegisterUseCase(repository);

        await assert.rejects(
            () => useCase.execute({
                username: "Sakura2",
                email: "sakura@test.fr",
                password: "Sakura123!",
            }),
            (error: unknown) => {
                assert.ok(error instanceof AuthError);
                assert.equal(error.statusCode, 409);
                return true;
            }
        );

        assert.equal(createWasCalled, false);
    });
});
