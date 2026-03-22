import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, ChevronRight, Heart, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useToggleFavorite,
  useUserProgress,
  useWords,
} from "../hooks/useQueries";
import { categoryColor } from "../lib/categoryColor";

export default function Flashcards() {
  const { data: words, isLoading } = useWords();
  const { data: progress } = useUserProgress();
  const toggleFavorite = useToggleFavorite();

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);

  const word = words?.[index];
  const favorites = new Set(progress?.favoritedWords.map(String) ?? []);
  const isFav = word ? favorites.has(String(word.id)) : false;

  function goNext() {
    if (!words) return;
    setDirection(1);
    setFlipped(false);
    setTimeout(() => setIndex((i) => (i + 1) % words.length), 50);
  }

  function goPrev() {
    if (!words) return;
    setDirection(-1);
    setFlipped(false);
    setTimeout(
      () => setIndex((i) => (i - 1 + words.length) % words.length),
      50,
    );
  }

  async function handleFavorite() {
    if (!word) return;
    await toggleFavorite.mutateAsync(word.id);
    toast.success(isFav ? "Removed from favorites" : "Added to favorites");
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-card border-b border-border px-5 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-bold text-foreground">Flashcards</h1>
        {words && (
          <p className="text-xs text-muted-foreground mt-0.5">
            Card {index + 1} of {words.length}
          </p>
        )}
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-5 py-8 gap-6">
        {isLoading ? (
          <Skeleton className="w-full h-72 rounded-3xl" />
        ) : word ? (
          <>
            <div className="w-full bg-muted rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: `${words ? ((index + 1) / words.length) * 100 : 0}%`,
                  background: "oklch(0.63 0.14 165)",
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.25 }}
                className="w-full cursor-pointer select-none"
                onClick={() => setFlipped((f) => !f)}
                data-ocid="flashcard.canvas_target"
              >
                <div
                  className="perspective-1000 w-full"
                  style={{ height: "280px" }}
                >
                  <div
                    className={`flip-card-inner w-full h-full ${flipped ? "flipped" : ""}`}
                  >
                    {/* Front */}
                    <div
                      className="flip-card-face w-full h-full rounded-3xl p-7 flex flex-col justify-between"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.94 0.04 178), oklch(0.89 0.05 172))",
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <Badge
                          className="text-[11px] border-0 font-semibold"
                          style={{
                            background: categoryColor(word.category).bg,
                            color: categoryColor(word.category).text,
                          }}
                        >
                          {word.category}
                        </Badge>
                        <span className="text-xs text-foreground/50 bg-white/40 px-2 py-0.5 rounded-full">
                          {word.partOfSpeech}
                        </span>
                      </div>
                      <div className="text-center">
                        <p className="text-5xl font-extrabold tracking-tight text-foreground mb-2">
                          {word.word}
                        </p>
                        <p className="text-xs text-foreground/50 font-medium">
                          {word.difficulty} difficulty
                        </p>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 text-foreground/50">
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">
                          Tap to reveal
                        </span>
                      </div>
                    </div>

                    {/* Back */}
                    <div className="flip-card-back flip-card-face w-full h-full rounded-3xl p-7 flex flex-col justify-between bg-card border border-border shadow-card">
                      <div className="flex items-center justify-between">
                        <Badge
                          className="text-[11px] border-0 font-semibold"
                          style={{
                            background: categoryColor(word.category).bg,
                            color: categoryColor(word.category).text,
                          }}
                        >
                          {word.category}
                        </Badge>
                        <span
                          className="text-xs font-bold"
                          style={{ color: "oklch(0.63 0.14 165)" }}
                        >
                          Definition
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground/80 leading-relaxed mb-4">
                          {word.definition}
                        </p>
                        <p
                          className="text-xs text-muted-foreground italic leading-relaxed border-l-2 pl-3"
                          style={{ borderColor: "oklch(0.63 0.14 165)" }}
                        >
                          &ldquo;{word.example}&rdquo;
                        </p>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 text-muted-foreground">
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span className="text-xs font-medium">
                          Tap to flip back
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="w-full flex items-center justify-between gap-4">
              <Button
                data-ocid="flashcard.pagination_prev"
                variant="outline"
                size="icon"
                onClick={goPrev}
                className="w-12 h-12 rounded-2xl"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              <button
                type="button"
                data-ocid="flashcard.toggle"
                onClick={handleFavorite}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl border font-semibold text-sm transition-colors ${
                  isFav
                    ? "bg-red-50 border-red-200 text-red-500"
                    : "bg-card border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                <Heart className={`w-4 h-4 ${isFav ? "fill-red-400" : ""}`} />
                {isFav ? "Favorited" : "Favorite"}
              </button>

              <Button
                data-ocid="flashcard.pagination_next"
                variant="outline"
                size="icon"
                onClick={goNext}
                className="w-12 h-12 rounded-2xl"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center" data-ocid="flashcard.empty_state">
            <p className="text-muted-foreground">No flashcards available.</p>
          </div>
        )}
      </div>
    </div>
  );
}
