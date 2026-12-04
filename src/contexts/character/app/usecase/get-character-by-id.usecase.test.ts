import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { GetCharacterByIdUseCase } from "./get-character-by-id.usecase.js";
import { ICharacterRepository } from "../interfaces/character.repository.interface.js";
import { CharacterType } from "../../infra/persistence/typeorm/Character.entity.js";

describe("GetCharacterByIdUseCase", () => {
    it("retourne le caractère correspondant à son identifiant", async () => {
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
            findById: async (id) => id === 1 ? character : null,
            create: async () => character,
            update: async () => null,
            delete: async () => false,
            search: async () => [],
        };

        const result = await new GetCharacterByIdUseCase(repository).execute(1);

        assert.equal(result.character, "あ");
    });

    it("refuse un identifiant inexistant", async () => {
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
            () => new GetCharacterByIdUseCase(repository).execute(999)
        );
    });
});
