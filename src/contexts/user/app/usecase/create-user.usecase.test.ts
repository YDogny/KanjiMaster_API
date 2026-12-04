import { describe, it } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcrypt";

import { CreateUserUseCase } from "./create-user.usecase.js";
import { IUserRepository } from "../interfaces/user.repository.interface.js";

describe("CreateUserUseCase", () => {
    it("crée un utilisateur avec un mot de passe haché", async () => {
        let savedPassword = "";

        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async () => null,
            findByEmail: async () => null,
            deleteUser: async () => false,
            updateUser: async () => null,
            createUser: async (data) => {
                savedPassword = data.password;
                return {
                    id: 1,
                    ...data,
                    createdAt: new Date(),
                };
            },
        };

        const useCase = new CreateUserUseCase(repository);
        const result = await useCase.execute({
            username: "Sakura",
            email: "sakura@test.fr",
            password: "Sakura123!",
        });

        assert.equal(result.email, "sakura@test.fr");
        assert.notEqual(savedPassword, "Sakura123!");
        assert.equal(await bcrypt.compare("Sakura123!", savedPassword), true);
    });

    it("refuse un email déjà utilisé", async () => {
        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async () => null,
            findByEmail: async () => ({
                id: 1,
                username: "Sakura",
                email: "sakura@test.fr",
                password: "hash",
                createdAt: new Date(),
            }),
            deleteUser: async () => false,
            updateUser: async () => null,
            createUser: async () => {
                throw new Error("createUser ne devrait pas être appelé");
            },
        };

        const useCase = new CreateUserUseCase(repository);

        await assert.rejects(() => useCase.execute({
            username: "Sakura2",
            email: "sakura@test.fr",
            password: "Sakura123!",
        }));
    });
});
