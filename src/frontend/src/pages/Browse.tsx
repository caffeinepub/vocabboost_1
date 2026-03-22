import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useSearchWords,
  useToggleFavorite,
  useUserProgress,
} from "../hooks/useQueries";
import { categoryColor } from "../lib/categoryColor";

const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6"];

export default function Browse() {
  const [query, setQuery] = useState("");
  const { data: words, isLoading } = useSearchWords(query);
  const { data: progress } = useUserProgress();
  const toggleFavorite = useToggleFavorite();

  const favorites = new Set(progress?.favoritedWords.map(String) ?? []);

  async function handleToggle(wordId: bigint) {
    await toggleFavorite.mutateAsync(wordId);
    const isFav = favorites.has(String(wordId));
    toast.success(isFav ? "Removed from favorites" : "Added to favorites");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-card border-b border-border px-5 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-bold text-foreground mb-3">Browse Words</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            data-ocid="browse.search_input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vocabulary..."
            className="pl-9 rounded-xl h-10 text-sm"
          />
        </div>
      </header>

      <div className="flex-1 px-5 py-4">
        {isLoading ? (
          <div className="flex flex-col gap-3" data-ocid="browse.loading_state">
            {SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-24 w-full rounded-2xl" />
            ))}
          </div>
        ) : words && words.length > 0 ? (
          <div className="flex flex-col gap-3" data-ocid="browse.list">
            {words.map((word, i) => {
              const isFav = favorites.has(String(word.id));
              const colors = categoryColor(word.category);
              return (
                <motion.div
                  key={String(word.id)}
                  data-ocid={`browse.item.${i + 1}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(i * 0.04, 0.3) }}
                  className="bg-card border border-border rounded-2xl p-4 shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <span className="font-bold text-foreground text-base">
                          {word.word}
                        </span>
                        <Badge
                          className="text-[10px] font-semibold border-0 px-2 py-0.5"
                          style={{ background: colors.bg, color: colors.text }}
                        >
                          {word.category}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded-full">
                          {word.partOfSpeech}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-snug line-clamp-2">
                        {word.definition}
                      </p>
                    </div>
                    <button
                      type="button"
                      data-ocid={`browse.toggle.${i + 1}`}
                      onClick={() => handleToggle(word.id)}
                      className={`shrink-0 p-2 rounded-xl transition-colors ${
                        isFav
                          ? "text-red-400 bg-red-50"
                          : "text-muted-foreground hover:text-foreground bg-muted"
                      }`}
                      aria-label={
                        isFav ? "Remove from favorites" : "Add to favorites"
                      }
                    >
                      <Heart
                        className={`w-4 h-4 ${isFav ? "fill-red-400" : ""}`}
                      />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center py-20 gap-3"
            data-ocid="browse.empty_state"
          >
            <Search className="w-12 h-12 text-muted-foreground/40" />
            <p className="text-muted-foreground text-sm text-center">
              {query
                ? `No words matching "${query}"`
                : "No words available yet."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
