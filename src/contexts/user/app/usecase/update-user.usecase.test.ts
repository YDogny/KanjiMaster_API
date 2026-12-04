import { describe, it } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcrypt";

import { UpdateUserUseCase } from "./update-user.usecase.js";
import { IUserRepository } from "../interfaces/user.repository.interface.js";

describe("UpdateUserUseCase", () => {
    it("modifie le nom d'utilisateur", async () => {
        const existingUser = {
            id: 1,
            username: "Sakura",
            email: "sakura@test.fr",
            password: "old-hash",
            createdAt: new Date(),
        };

        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async () => existingUser,
            findByEmail: async () => null,
            deleteUser: async () => false,
            createUser: async () => existingUser,
            updateUser: async (_id, data) => ({ ...existingUser, ...data }),
        };

        const result = await new UpdateUserUseCase(repository).execute(1, {
            username: "SakuraHaruno",
        });

        assert.equal(result.username, "SakuraHaruno");
    });

    it("hach le nouveau mot de passe avant sa sauvegarde", async () => {
        const existingUser = {
            id: 1,
            username: "Sakura",
            email: "sakura@test.fr",
            password: "old-hash",
            createdAt: new Date(),
        };

        let savedPassword = "";

        const repository: IUserRepository = {
            getAll: async () => [],
            findById: async () => existingUser,
            findByEmail: async () => null,
            deleteUser: async () => false,
            createUser: async () => existingUser,
            updateUser: async (_id, data) => {
                savedPassword = data.password ?? "";
                return { ...existingUser, ...data };
            },
        };

        await new UpdateUserUseCase(repository).execute(1, {
            password: "Nouveau123!",
        });

        assert.notEqual(savedPassword, "Nouveau123!");
        assert.equal(await bcrypt.compare("Nouveau123!", savedPassword), true);
    });
});
