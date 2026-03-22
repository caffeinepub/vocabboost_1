import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProgress {
    xp: bigint;
    favoritedWords: Array<bigint>;
    streak: bigint;
}
export interface Word {
    id: bigint;
    difficulty: string;
    word: string;
    example: string;
    category: string;
    definition: string;
    partOfSpeech: string;
}
export interface backendInterface {
    addXP(amount: bigint): Promise<void>;
    getFavorites(): Promise<Array<Word>>;
    getQuizWords(count: bigint): Promise<Array<Word>>;
    getUserProgress(): Promise<UserProgress>;
    getWordOfTheDay(): Promise<Word>;
    getWords(): Promise<Array<Word>>;
    searchWords(searchQuery: string): Promise<Array<Word>>;
    toggleFavorite(wordId: bigint): Promise<void>;
}
