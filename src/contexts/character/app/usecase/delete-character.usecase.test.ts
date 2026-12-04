import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { DeleteCharacterUseCase } from "./delete-character.usecase.js";
import { ICharacterRepository } from "../interfaces/character.repository.interface.js";

describe("DeleteCharacterUseCase", () => {
    it("supprime un caractère existant", async () => {
        const repository: ICharacterRepository = {
            findAll: async () => [],
            findById: async () => null,
            create: async () => {
                throw new Error("Méthode non utilisée");
            },
            update: async () => null,
            delete: async (id) => id === 1,
            search: async () => [],
        };

        await assert.doesNotReject(
            () => new DeleteCharacterUseCase(repository).execute(1)
        );
    });

    it("refuse de supprimer un caractère inexistant", async () => {
        const repository: ICharacterRepository = {
            findAll: async () => [],
            findById: async () => null,
            create: async () => {
                throw new Error("Méthode non utilisée");
            },
            update: async () => null,
            delete: async () => false,
            search: async () => [],
        };

        await assert.rejects(
            () => new DeleteCharacterUseCase(repository).execute(999)
        );
    });
});
