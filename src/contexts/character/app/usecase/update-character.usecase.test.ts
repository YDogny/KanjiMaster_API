import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { UpdateCharacterUseCase } from "./update-character.usecase.js";
import { ICharacterRepository } from "../interfaces/character.repository.interface.js";
import { CharacterType } from "../../infra/persistence/typeorm/Character.entity.js";

describe("UpdateCharacterUseCase", () => {
    it("modifie un caractère existant", async () => {
        const character = {
            id: 1,
            character: "あ",
            type: CharacterType.HIRAGANA,
            romaji: "a",
            meaning: null,
            strokes: null,
            onYomi: null,
            kunYomi: null,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        const repository: ICharacterRepository = {
            findAll: async () => [],
            findById: async () => character,
            create: async () => character,
            update: async (_id, data) => ({ ...character, ...data }),
            delete: async () => false,
            search: async () => [],
        };

        const result = await new UpdateCharacterUseCase(repository).execute(1, {
            romaji: "A",
        });

        assert.equal(result.romaji, "A");
    });

    it("refuse de modifier un caractère inexistant", async () => {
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
            () => new UpdateCharacterUseCase(repository).execute(999, {
                romaji: "A",
            })
        );
    });
});
