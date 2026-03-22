import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { useFavorites, useToggleFavorite } from "../hooks/useQueries";
import { categoryColor } from "../lib/categoryColor";

const SKELETON_KEYS = ["s1", "s2", "s3", "s4"];

export default function Favorites() {
  const { data: favorites, isLoading } = useFavorites();
  const toggleFavorite = useToggleFavorite();

  async function handleRemove(wordId: bigint) {
    await toggleFavorite.mutateAsync(wordId);
    toast.success("Removed from favorites");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-card border-b border-border px-5 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-bold text-foreground">Saved Words</h1>
        {favorites && (
          <p className="text-xs text-muted-foreground mt-0.5">
            {favorites.length} word{favorites.length !== 1 ? "s" : ""} saved
          </p>
        )}
      </header>

      <div className="flex-1 px-5 py-4">
        {isLoading ? (
          <div
            className="flex flex-col gap-3"
            data-ocid="favorites.loading_state"
          >
            {SKELETON_KEYS.map((k) => (
              <Skeleton key={k} className="h-28 w-full rounded-2xl" />
            ))}
          </div>
        ) : favorites && favorites.length > 0 ? (
          <div className="flex flex-col gap-3" data-ocid="favorites.list">
            <AnimatePresence>
              {favorites.map((word, i) => {
                const colors = categoryColor(word.category);
                return (
                  <motion.div
                    key={String(word.id)}
                    data-ocid={`favorites.item.${i + 1}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-card border border-border rounded-2xl p-4 shadow-card"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <Heart className="w-3.5 h-3.5 fill-red-400 text-red-400 shrink-0" />
                          <span className="font-bold text-foreground">
                            {word.word}
                          </span>
                          <Badge
                            className="text-[10px] font-semibold border-0 px-2 py-0.5"
                            style={{
                              background: colors.bg,
                              color: colors.text,
                            }}
                          >
                            {word.category}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground leading-snug mb-2">
                          {word.definition}
                        </p>
                        <p
                          className="text-xs text-muted-foreground/70 italic leading-relaxed border-l-2 pl-3"
                          style={{ borderColor: "oklch(0.63 0.14 165)" }}
                        >
                          &ldquo;{word.example}&rdquo;
                        </p>
                      </div>
                      <button
                        type="button"
                        data-ocid={`favorites.delete_button.${i + 1}`}
                        onClick={() => handleRemove(word.id)}
                        className="shrink-0 p-2 rounded-xl text-muted-foreground hover:text-destructive bg-muted transition-colors"
                        aria-label="Remove from favorites"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center py-20 gap-3"
            data-ocid="favorites.empty_state"
          >
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-2"
              style={{ background: "oklch(0.94 0.04 178)" }}
            >
              <Heart className="w-9 h-9 text-foreground/30" />
            </div>
            <p className="font-semibold text-foreground">No saved words yet</p>
            <p className="text-muted-foreground text-sm text-center max-w-[200px]">
              Tap the heart icon on any word to save it here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
