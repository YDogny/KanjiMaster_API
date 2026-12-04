import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { CreateCharacterUseCase } from "./create-character.usecase.js";
import { CharacterType } from "../../infra/persistence/typeorm/Character.entity.js";
import { ICharacterRepository } from "../interfaces/character.repository.interface.js";

describe("CreateCharacterUseCase", () => {
    it("transmet les données au repository et retourne le caractère créé", async () => {
        const repository: ICharacterRepository = {
            findAll: async () => [],
            findById: async () => null,
            update: async () => null,
            delete: async () => false,
            search: async () => [],
            create: async (data) => ({
                id: 1,
                ...data,
                createdAt: new Date(),
                updatedAt: new Date(),
            }),
        };

        const useCase = new CreateCharacterUseCase(repository);

        const result = await useCase.execute({
            character: "あ",
            type: CharacterType.HIRAGANA,
            romaji: "a",
            meaning: null,
            strokes: null,
            onYomi: null,
            kunYomi: null,
        });

        assert.equal(result.id, 1);
        assert.equal(result.character, "あ");
        assert.equal(result.type, CharacterType.HIRAGANA);
        assert.equal(result.romaji, "a");
    });
});
