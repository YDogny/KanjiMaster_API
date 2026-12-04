import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { GetAllCharactersUseCase } from "./get-all-characters.usecase.js";
import { ICharacterRepository } from "../interfaces/character.repository.interface.js";
import { CharacterType } from "../../infra/persistence/typeorm/Character.entity.js";

describe("GetAllCharactersUseCase", () => {
    it("retourne tous les caractères", async () => {
        const characters = [{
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
        }];

        const repository: ICharacterRepository = {
            findAll: async () => characters,
            findById: async () => null,
            create: async () => characters[0],
            update: async () => null,
            delete: async () => false,
            search: async () => [],
        };

        const result = await new GetAllCharactersUseCase(repository).execute();

        assert.equal(result.length, 1);
        assert.equal(result[0].character, "あ");
    });
});
