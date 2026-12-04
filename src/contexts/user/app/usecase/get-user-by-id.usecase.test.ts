import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { GetUserByIdUseCase } from "./get-user-by-id.usecase.js";
import { IUserRepository } from "../interfaces/user.repository.interface.js";

describe("GetUserByIdUseCase", () => {
    it("retourne l'utilisateur correspondant à son identifiant", async () => {
        const user = {
            id: 7,
            username: "Naruto",
            email: "naruto@test.fr",
            password: "hash",
            createdAt: new Date(),
        };

        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async (id) => id === 7 ? user : null,
            findByEmail: async () => null,
            deleteUser: async () => false,
            createUser: async () => user,
            updateUser: async () => null,
        };

        const result = await new GetUserByIdUseCase(repository).execute(7);

        assert.equal(result.id, 7);
        assert.equal(result.username, "Naruto");
    });

    it("refuse un identifiant inexistant", async () => {
        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async () => null,
            findByEmail: async () => null,
            deleteUser: async () => false,
            createUser: async () => {
                throw new Error("Méthode non utilisée");
            },
            updateUser: async () => null,
        };

        await assert.rejects(
            () => new GetUserByIdUseCase(repository).execute(999)
        );
    });
});
