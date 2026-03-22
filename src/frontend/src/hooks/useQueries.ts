import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { UserProgress, Word } from "../backend.d";
import { useActor } from "./useActor";

export function useWordOfTheDay() {
  const { actor, isFetching } = useActor();
  return useQuery<Word>({
    queryKey: ["wordOfTheDay"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getWordOfTheDay();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useWords() {
  const { actor, isFetching } = useActor();
  return useQuery<Word[]>({
    queryKey: ["words"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWords();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchWords(query: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Word[]>({
    queryKey: ["searchWords", query],
    queryFn: async () => {
      if (!actor) return [];
      if (!query.trim()) return actor.getWords();
      return actor.searchWords(query);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useQuizWords(count: number) {
  const { actor, isFetching } = useActor();
  return useQuery<Word[]>({
    queryKey: ["quizWords", count],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuizWords(BigInt(count));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserProgress() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProgress>({
    queryKey: ["userProgress"],
    queryFn: async () => {
      if (!actor) throw new Error("No actor");
      return actor.getUserProgress();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFavorites() {
  const { actor, isFetching } = useActor();
  return useQuery<Word[]>({
    queryKey: ["favorites"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFavorites();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useToggleFavorite() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (wordId: bigint) => {
      if (!actor) throw new Error("No actor");
      return actor.toggleFavorite(wordId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      queryClient.invalidateQueries({ queryKey: ["userProgress"] });
    },
  });
}

export function useAddXP() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (amount: number) => {
      if (!actor) throw new Error("No actor");
      return actor.addXP(BigInt(amount));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["userProgress"] });
    },
  });
}
