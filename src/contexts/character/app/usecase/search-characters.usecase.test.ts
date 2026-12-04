import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { SearchCharactersUseCase } from "./search-characters.usecase.js";
import {
    CharacterEntity,
    CharacterType,
} from "../../infra/persistence/typeorm/Character.entity.js";
import { ICharacterRepository } from "../interfaces/character.repository.interface.js";

describe("SearchCharactersUseCase", () => {
    it("supprime les espaces inutiles avant la recherche", async () => {
        let searchedTerm = "";

        const repository: ICharacterRepository = {
            findAll: async () => [],
            findById: async () => null,
            create: async () => {
                throw new Error("Méthode non utilisée");
            },
            update: async () => null,
            delete: async () => false,
            search: async (term) => {
                searchedTerm = term;
                return [];
            },
        };

        const useCase = new SearchCharactersUseCase(repository);

        await useCase.execute("  Sakura  ");

        assert.equal(searchedTerm, "Sakura");
    });

    it("retourne les caractères trouvés par le repository", async () => {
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
        } as CharacterEntity;

        const repository: ICharacterRepository = {
            findAll: async () => [],
            findById: async () => null,
            create: async () => character,
            update: async () => null,
            delete: async () => false,
            search: async () => [character],
        };

        const useCase = new SearchCharactersUseCase(repository);

        const result = await useCase.execute("あ");

        assert.equal(result.length, 1);
        assert.equal(result[0].character, "あ");
    });
});
