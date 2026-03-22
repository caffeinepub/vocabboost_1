import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, RefreshCw, Trophy, XCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";
import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { Word } from "../backend.d";
import { useAddXP, useQuizWords } from "../hooks/useQueries";

interface Question {
  word: Word;
  options: string[];
  correctIndex: number;
}

function buildQuestions(words: Word[]): Question[] {
  return words.map((word, i) => {
    const distractors = words
      .filter((_, j) => j !== i)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((w) => w.definition);
    const options = [...distractors, word.definition].sort(
      () => Math.random() - 0.5,
    );
    return {
      word,
      options,
      correctIndex: options.indexOf(word.definition),
    };
  });
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export default function Quiz() {
  const { data: quizWords, isLoading, refetch } = useQuizWords(8);
  const addXP = useAddXP();

  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [totalXPEarned, setTotalXPEarned] = useState(0);

  const currentQuestions =
    questions ??
    (quizWords && quizWords.length >= 4 ? buildQuestions(quizWords) : null);
  const question = currentQuestions?.[qIndex];

  const handleAnswer = useCallback(
    async (optionIndex: number) => {
      if (selected !== null || !question) return;
      setSelected(optionIndex);
      const correct = optionIndex === question.correctIndex;
      if (correct) {
        const xp = 10;
        setScore((s) => s + 1);
        setTotalXPEarned((t) => t + xp);
        await addXP.mutateAsync(xp);
        toast.success(`+${xp} XP! Correct! 🎉`);
      } else {
        toast.error("Not quite — try the next one!");
      }

      setTimeout(() => {
        if (currentQuestions && qIndex + 1 >= currentQuestions.length) {
          setFinished(true);
        } else {
          setQIndex((q) => q + 1);
          setSelected(null);
        }
      }, 1200);
    },
    [selected, question, qIndex, currentQuestions, addXP],
  );

  async function handleRestart() {
    await refetch();
    setQuestions(null);
    setQIndex(0);
    setSelected(null);
    setScore(0);
    setTotalXPEarned(0);
    setFinished(false);
  }

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-card border-b border-border px-5 py-4 sticky top-0 z-10">
        <h1 className="text-lg font-bold text-foreground">Vocabulary Quiz</h1>
        {currentQuestions && !finished && (
          <p className="text-xs text-muted-foreground mt-0.5">
            Question {qIndex + 1} of {currentQuestions.length}
          </p>
        )}
      </header>

      <div className="flex-1 flex flex-col px-5 py-6 gap-5">
        {isLoading ? (
          <div data-ocid="quiz.loading_state" className="flex flex-col gap-4">
            <Skeleton className="h-3 w-full rounded-full" />
            <Skeleton className="h-32 w-full rounded-2xl" />
            {["a", "b", "c", "d"].map((k) => (
              <Skeleton key={k} className="h-14 w-full rounded-2xl" />
            ))}
          </div>
        ) : finished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-6 py-8"
            data-ocid="quiz.success_state"
          >
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ background: "oklch(0.94 0.04 178)" }}
            >
              <Trophy
                className="w-12 h-12"
                style={{ color: "oklch(0.33 0.15 264)" }}
              />
            </div>
            <div className="text-center">
              <h2 className="text-3xl font-extrabold text-foreground mb-1">
                Quiz Complete!
              </h2>
              <p className="text-muted-foreground text-sm">
                You answered {score} of {currentQuestions?.length} correctly
              </p>
            </div>
            <div className="w-full grid grid-cols-2 gap-3">
              <div className="bg-card border border-border rounded-2xl p-4 text-center shadow-card">
                <div className="text-3xl font-extrabold text-foreground">
                  {score}/{currentQuestions?.length}
                </div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">
                  Score
                </div>
              </div>
              <div className="bg-card border border-border rounded-2xl p-4 text-center shadow-card">
                <div
                  className="text-3xl font-extrabold"
                  style={{ color: "oklch(0.63 0.14 165)" }}
                >
                  +{totalXPEarned}
                </div>
                <div className="text-xs text-muted-foreground font-medium mt-0.5">
                  XP Earned ⭐
                </div>
              </div>
            </div>
            <Button
              data-ocid="quiz.primary_button"
              onClick={handleRestart}
              className="w-full rounded-2xl text-sm font-bold"
              style={{ background: "oklch(0.33 0.15 264)", color: "white" }}
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Play Again
            </Button>
          </motion.div>
        ) : question ? (
          <>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${currentQuestions ? (qIndex / currentQuestions.length) * 100 : 0}%`,
                  background: "oklch(0.63 0.14 165)",
                }}
              />
            </div>

            <div className="flex items-center justify-end">
              <div className="text-xs font-semibold bg-amber-50 text-amber-700 px-3 py-1 rounded-full">
                ⭐ {score * 10} XP
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={qIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-4"
              >
                <div
                  className="rounded-3xl p-6"
                  style={{ background: "oklch(0.94 0.04 178)" }}
                >
                  <p className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-2">
                    What does this word mean?
                  </p>
                  <p className="text-4xl font-extrabold text-foreground tracking-tight">
                    {question.word.word}
                  </p>
                  <p className="text-xs text-foreground/50 mt-2 font-medium">
                    {question.word.partOfSpeech} · {question.word.category}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5" data-ocid="quiz.list">
                  {question.options.map((option, i) => {
                    const isCorrect = i === question.correctIndex;
                    const isWrong = i === selected && !isCorrect;
                    const revealed = selected !== null;
                    let btnClass = "bg-card border-border text-foreground";
                    let icon: ReactNode = null;
                    if (revealed) {
                      if (isCorrect) {
                        btnClass =
                          "bg-green-50 border-green-300 text-green-800";
                        icon = (
                          <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                        );
                      } else if (isWrong) {
                        btnClass = "bg-red-50 border-red-300 text-red-700";
                        icon = (
                          <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                        );
                      }
                    }
                    return (
                      <motion.button
                        type="button"
                        key={option}
                        data-ocid={`quiz.item.${i + 1}`}
                        whileTap={{ scale: selected === null ? 0.97 : 1 }}
                        onClick={() => handleAnswer(i)}
                        disabled={selected !== null}
                        className={`w-full flex items-center gap-3 p-4 rounded-2xl border text-left text-sm font-medium transition-colors shadow-card ${btnClass}`}
                      >
                        <span
                          className="w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                          style={{ background: "oklch(0.93 0.01 264)" }}
                        >
                          {OPTION_LABELS[i]}
                        </span>
                        <span className="flex-1 leading-snug">{option}</span>
                        {icon}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </>
        ) : (
          <div
            className="flex flex-col items-center justify-center gap-4 py-16"
            data-ocid="quiz.empty_state"
          >
            <p className="text-muted-foreground text-sm text-center">
              Not enough words for a quiz yet.
            </p>
            <Button onClick={() => refetch()} data-ocid="quiz.primary_button">
              Try Again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
