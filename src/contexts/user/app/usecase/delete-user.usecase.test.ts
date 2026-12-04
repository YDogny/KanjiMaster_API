import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { DeleteUserUseCase } from "./delete-user.usecase.js";
import { IUserRepository } from "../interfaces/user.repository.interface.js";

describe("DeleteUserUseCase", () => {
    it("supprime un utilisateur existant", async () => {
        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async () => null,
            findByEmail: async () => null,
            deleteUser: async (id) => id === 1,
            createUser: async () => {
                throw new Error("Méthode non utilisée");
            },
            updateUser: async () => null,
        };

        const result = await new DeleteUserUseCase(repository).execute(1);

        assert.equal(result, "Ok");
    });

    it("refuse la suppression d'un utilisateur inexistant", async () => {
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
            () => new DeleteUserUseCase(repository).execute(999)
        );
    });
});
