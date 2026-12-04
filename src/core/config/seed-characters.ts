import { db } from "./data-source.js";
import {
  CharacterEntity,
  CharacterType,
} from "../../contexts/character/infra/persistence/typeorm/Character.entity.js";

// Les 46 hiragana de base
const hiragana: [string, string][] = [
  ["あ", "a"], ["い", "i"], ["う", "u"], ["え", "e"], ["お", "o"],
  ["か", "ka"], ["き", "ki"], ["く", "ku"], ["け", "ke"], ["こ", "ko"],
  ["さ", "sa"], ["し", "shi"], ["す", "su"], ["せ", "se"], ["そ", "so"],
  ["た", "ta"], ["ち", "chi"], ["つ", "tsu"], ["て", "te"], ["と", "to"],
  ["な", "na"], ["に", "ni"], ["ぬ", "nu"], ["ね", "ne"], ["の", "no"],
  ["は", "ha"], ["ひ", "hi"], ["ふ", "fu"], ["へ", "he"], ["ほ", "ho"],
  ["ま", "ma"], ["み", "mi"], ["む", "mu"], ["め", "me"], ["も", "mo"],
  ["や", "ya"], ["ゆ", "yu"], ["よ", "yo"],
  ["ら", "ra"], ["り", "ri"], ["る", "ru"], ["れ", "re"], ["ろ", "ro"],
  ["わ", "wa"], ["を", "wo"], ["ん", "n"],
];

// Les 46 katakana de base
const katakana: [string, string][] = [
  ["ア", "a"], ["イ", "i"], ["ウ", "u"], ["エ", "e"], ["オ", "o"],
  ["カ", "ka"], ["キ", "ki"], ["ク", "ku"], ["ケ", "ke"], ["コ", "ko"],
  ["サ", "sa"], ["シ", "shi"], ["ス", "su"], ["セ", "se"], ["ソ", "so"],
  ["タ", "ta"], ["チ", "chi"], ["ツ", "tsu"], ["テ", "te"], ["ト", "to"],
  ["ナ", "na"], ["ニ", "ni"], ["ヌ", "nu"], ["ネ", "ne"], ["ノ", "no"],
  ["ハ", "ha"], ["ヒ", "hi"], ["フ", "fu"], ["ヘ", "he"], ["ホ", "ho"],
  ["マ", "ma"], ["ミ", "mi"], ["ム", "mu"], ["メ", "me"], ["モ", "mo"],
  ["ヤ", "ya"], ["ユ", "yu"], ["ヨ", "yo"],
  ["ラ", "ra"], ["リ", "ri"], ["ル", "ru"], ["レ", "re"], ["ロ", "ro"],
  ["ワ", "wa"], ["ヲ", "wo"], ["ン", "n"],
];

// Kanji débutants : caractère, sens français, traits, lecture on, lecture kun
// Les lectures multiples sont séparées par une virgule.
const kanji: [string, string, number, string, string][] = [
  ["一", "un", 1, "イチ, イツ", "ひと"],
  ["二", "deux", 2, "ニ", "ふた"],
  ["三", "trois", 3, "サン", "み"],
  ["四", "quatre", 5, "シ", "よ, よん"],
  ["五", "cinq", 4, "ゴ", "いつ"],
  ["六", "six", 4, "ロク", "む"],
  ["七", "sept", 2, "シチ", "なな"],
  ["八", "huit", 2, "ハチ", "や"],
  ["九", "neuf", 2, "キュウ, ク", "ここの"],
  ["十", "dix", 2, "ジュウ, ジッ", "とお"],
  ["百", "cent", 6, "ヒャク", ""],
  ["千", "mille", 3, "セン", "ち"],
  ["万", "dix mille", 3, "マン, バン", ""],
  ["円", "yen, cercle", 4, "エン", "まる"],
  ["日", "jour, soleil", 4, "ニチ, ジツ", "ひ, か"],
  ["月", "mois, lune", 4, "ゲツ, ガツ", "つき"],
  ["火", "feu", 4, "カ", "ひ"],
  ["水", "eau", 4, "スイ", "みず"],
  ["木", "arbre, bois", 4, "モク, ボク", "き"],
  ["金", "argent, or", 8, "キン, コン", "かね, かな"],
  ["土", "terre, sol", 3, "ド, ト", "つち"],
  ["年", "année", 6, "ネン", "とし"],
  ["時", "heure, temps", 10, "ジ", "とき"],
  ["分", "minute, partie", 4, "ブン, フン", "わ"],
  ["半", "moitié", 5, "ハン", "なか"],
  ["今", "maintenant", 4, "コン, キン", "いま"],
  ["先", "avant, précédent", 6, "セン", "さき"],
  ["生", "vie, naissance", 5, "セイ, ショウ", "い, う, なま"],
  ["大", "grand", 3, "ダイ, タイ", "おお"],
  ["小", "petit", 3, "ショウ", "ちい, こ, お"],
  ["中", "milieu, intérieur", 4, "チュウ", "なか"],
  ["上", "dessus, haut", 3, "ジョウ, ショウ", "うえ, あ, のぼ"],
  ["下", "dessous, bas", 3, "カ, ゲ", "した, さ, くだ, お"],
  ["前", "devant, avant", 9, "ゼン", "まえ"],
  ["山", "montagne", 3, "サン, セン", "やま"],
  ["川", "rivière", 3, "セン", "かわ"],
  ["田", "rizière", 5, "デン", "た"],
  ["人", "personne", 2, "ジン, ニン", "ひと"],
  ["女", "femme", 3, "ジョ, ニョ", "おんな, め"],
  ["男", "homme", 7, "ダン, ナン", "おとこ"],
  ["子", "enfant", 3, "シ, ス", "こ"],
  ["父", "père", 4, "フ", "ちち"],
  ["母", "mère", 5, "ボ", "はは"],
  ["友", "ami", 4, "ユウ", "とも"],
  ["名", "nom", 6, "メイ, ミョウ", "な"],
  ["本", "livre, origine", 5, "ホン", "もと"],
  ["学", "étude, apprendre", 8, "ガク", "まな"],
  ["校", "école", 10, "コウ", ""],
  ["休", "repos, se reposer", 6, "キュウ", "やす"],
  ["何", "quoi, combien", 7, "カ", "なに, なん"],
  ["週", "semaine", 11, "シュウ", ""],
  ["午", "midi", 4, "ゴ", ""],
  ["入", "entrer", 2, "ニュウ", "い, はい"],
  ["出", "sortir", 5, "シュツ, スイ", "で, だ"],
  ["見", "voir, regarder", 7, "ケン", "み"],
  ["行", "aller", 6, "コウ, ギョウ", "い, おこな"],
  ["来", "venir", 7, "ライ", "く, き, こ"],
  ["食", "manger, nourriture", 9, "ショク, ジキ", "た, く"],
  ["飲", "boire", 12, "イン", "の"],
  ["話", "parler, conversation", 13, "ワ", "はな, はなし"],
  ["語", "langue, mot", 14, "ゴ", "かた"],
  ["読", "lire", 14, "ドク, トク", "よ"],
  ["書", "écrire", 10, "ショ", "か"],
  ["聞", "entendre, écouter", 14, "ブン, モン", "き"],
  ["買", "acheter", 12, "バイ", "か"],
  ["高", "haut, cher", 10, "コウ", "たか"],
  ["安", "bon marché, calme", 6, "アン", "やす"],
  ["新", "nouveau", 13, "シン", "あたら, あら, にい"],
  ["古", "ancien, vieux", 5, "コ", "ふる"],
  ["長", "long, chef", 8, "チョウ", "なが"],
  ["多", "nombreux, beaucoup", 6, "タ", "おお"],
  ["少", "peu", 4, "ショウ", "すく, すこ"],
  ["車", "voiture, véhicule", 7, "シャ", "くるま"],
  ["道", "route, chemin", 12, "ドウ, トウ", "みち"],
  ["天", "ciel", 4, "テン", "あめ, あま"],
  ["気", "esprit, énergie", 6, "キ, ケ", ""],
  ["雨", "pluie", 8, "ウ", "あめ, あま"],
  ["花", "fleur", 7, "カ", "はな"],
];

export async function seedCharacters(): Promise<void> {
  const characterRepository = db.getRepository(CharacterEntity);

  let added = 0;
  let skipped = 0;

  // Préparation des 92 kana
  const kanaData = [
    ...hiragana.map(([character, romaji]) => ({
      character,
      type: CharacterType.HIRAGANA,
      romaji,
      meaning: null,
      strokes: null,
      onYomi: null,
      kunYomi: null,
    })),
    ...katakana.map(([character, romaji]) => ({
      character,
      type: CharacterType.KATAKANA,
      romaji,
      meaning: null,
      strokes: null,
      onYomi: null,
      kunYomi: null,
    })),
  ];

  // Préparation des kanji
  const kanjiData = kanji.map(
    ([character, meaning, strokes, onYomi, kunYomi]) => ({
      character,
      type: CharacterType.KANJI,
      romaji: null,
      meaning,
      strokes,
      onYomi: onYomi || null,
      kunYomi: kunYomi || null,
    }),
  );

  const allCharacters = [...kanaData, ...kanjiData];

  for (const characterData of allCharacters) {
    const existingCharacter = await characterRepository.findOne({
      where: {
        character: characterData.character,
        type: characterData.type,
      },
    });

    if (existingCharacter) {
      skipped++;
      continue;
    }

    const newCharacter = characterRepository.create(characterData);
    await characterRepository.save(newCharacter);
    added++;
  }

  console.log(`Personnages ajoutés : ${added}`);
  console.log(`Personnages déjà présents, ignorés : ${skipped}`);
  console.log(`Total de caractères prévus : ${allCharacters.length}`);
}