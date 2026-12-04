import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { GetAllUsersUseCase } from "./get-all-users.usecase.js";
import { IUserRepository } from "../interfaces/user.repository.interface.js";

describe("GetAllUsersUseCase", () => {
    it("retourne la liste des utilisateurs", async () => {
        const users = [{
            id: 1,
            username: "Sakura",
            email: "sakura@test.fr",
            password: "hash",
            createdAt: new Date(),
        }];

        const repository: IUserRepository = {
            getAll: async () => users,
            findById: async () => null,
            findByEmail: async () => null,
            deleteUser: async () => false,
            createUser: async () => users[0],
            updateUser: async () => null,
        };

        const result = await new GetAllUsersUseCase(repository).execute();

        assert.equal(result.length, 1);
        assert.equal(result[0].username, "Sakura");
    });
});
