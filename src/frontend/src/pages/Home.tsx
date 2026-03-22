import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  CreditCard,
  Flame,
  HelpCircle,
  Star,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { Tab } from "../App";
import { useUserProgress, useWordOfTheDay } from "../hooks/useQueries";
import { categoryColor } from "../lib/categoryColor";

interface HomeProps {
  onNavigate: (tab: Tab) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const { data: word, isLoading: wordLoading } = useWordOfTheDay();
  const { data: progress, isLoading: progressLoading } = useUserProgress();

  const xp = progress ? Number(progress.xp) : 0;
  const streak = progress ? Number(progress.streak) : 0;
  const favoriteCount = progress ? progress.favoritedWords.length : 0;

  return (
    <div className="flex flex-col gap-0">
      {/* Header */}
      <header className="bg-card border-b border-border px-5 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground tracking-tight">
            LexiGrow
          </span>
        </div>
        <div className="flex items-center gap-3">
          {progressLoading ? (
            <Skeleton className="w-16 h-6 rounded-full" />
          ) : (
            <>
              <div className="flex items-center gap-1 bg-orange-50 text-orange-600 px-2.5 py-1 rounded-full text-sm font-semibold">
                <Flame className="w-3.5 h-3.5" />
                <span>{streak}</span>
              </div>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-600 px-2.5 py-1 rounded-full text-sm font-semibold">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{xp} XP</span>
              </div>
            </>
          )}
        </div>
      </header>

      <div className="px-5 py-5 flex flex-col gap-5">
        {/* Word of the Day */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-2 ml-1">
            Word of the Day
          </div>
          {wordLoading ? (
            <Skeleton className="h-52 w-full rounded-3xl" />
          ) : word ? (
            <div
              className="rounded-3xl p-6 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.94 0.04 178), oklch(0.88 0.05 172))",
              }}
            >
              <div
                className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-30"
                style={{ background: "oklch(0.63 0.14 165)" }}
              />
              <div
                className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-20"
                style={{ background: "oklch(0.33 0.15 264)" }}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-1">
                  <Badge
                    className="text-[11px] font-semibold px-2 py-0.5 border-0"
                    style={{
                      background: categoryColor(word.category).bg,
                      color: categoryColor(word.category).text,
                    }}
                  >
                    {word.category}
                  </Badge>
                  <span className="text-[11px] font-medium text-foreground/50 bg-white/40 px-2 py-0.5 rounded-full">
                    {word.partOfSpeech}
                  </span>
                </div>
                <h2 className="text-4xl font-extrabold text-foreground mt-3 mb-1 tracking-tight">
                  {word.word}
                </h2>
                <p className="text-sm font-medium text-foreground/70 leading-relaxed mb-3">
                  {word.definition}
                </p>
                <p className="text-xs text-foreground/55 italic leading-relaxed border-l-2 border-teal-400 pl-3">
                  &ldquo;{word.example}&rdquo;
                </p>
              </div>
            </div>
          ) : (
            <div
              className="rounded-3xl p-6 text-center"
              style={{ background: "oklch(0.94 0.03 178)" }}
            >
              <p className="text-muted-foreground text-sm">
                Loading today&apos;s word...
              </p>
            </div>
          )}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="grid grid-cols-3 gap-3"
        >
          {[
            { label: "Day Streak", value: streak, icon: "🔥" },
            { label: "Total XP", value: xp, icon: "⭐" },
            { label: "Favorites", value: favoriteCount, icon: "💜" },
          ].map((stat) => (
            <Card key={stat.label} className="shadow-card border-border">
              <CardContent className="p-3 text-center">
                <div className="text-xl mb-1">{stat.icon}</div>
                {progressLoading ? (
                  <Skeleton className="h-5 w-10 mx-auto mb-1" />
                ) : (
                  <div className="text-xl font-bold text-foreground">
                    {stat.value}
                  </div>
                )}
                <div className="text-[10px] font-medium text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
        >
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3 ml-1">
            Practice Now
          </div>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              data-ocid="home.flashcards.button"
              onClick={() => onNavigate("flashcards")}
              className="flex flex-col items-center gap-2 bg-card rounded-2xl p-4 shadow-card border border-border hover:shadow-card-hover transition-shadow active:scale-95"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.94 0.04 178)" }}
              >
                <CreditCard
                  className="w-5 h-5"
                  style={{ color: "oklch(0.33 0.15 264)" }}
                />
              </div>
              <span className="text-xs font-semibold text-foreground">
                Flashcards
              </span>
            </button>
            <button
              type="button"
              data-ocid="home.quiz.button"
              onClick={() => onNavigate("quiz")}
              className="flex flex-col items-center gap-2 bg-card rounded-2xl p-4 shadow-card border border-border hover:shadow-card-hover transition-shadow active:scale-95"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.96 0.04 90)" }}
              >
                <HelpCircle className="w-5 h-5 text-amber-600" />
              </div>
              <span className="text-xs font-semibold text-foreground">
                Quiz
              </span>
            </button>
            <button
              type="button"
              data-ocid="home.browse.button"
              onClick={() => onNavigate("browse")}
              className="flex flex-col items-center gap-2 bg-card rounded-2xl p-4 shadow-card border border-border hover:shadow-card-hover transition-shadow active:scale-95"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center"
                style={{ background: "oklch(0.93 0.03 260)" }}
              >
                <BookOpen
                  className="w-5 h-5"
                  style={{ color: "oklch(0.45 0.14 264)" }}
                />
              </div>
              <span className="text-xs font-semibold text-foreground">
                Browse
              </span>
            </button>
          </div>
        </motion.div>

        {/* Tip section */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="rounded-2xl p-4 border border-border bg-card shadow-card"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">💡</span>
            <span className="text-xs font-bold text-foreground uppercase tracking-wide">
              Learning Tip
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Reviewing vocabulary in short daily sessions is more effective than
            long occasional sessions. Aim for 10–15 minutes each day!
          </p>
        </motion.div>

        {/* Footer */}
        <footer className="text-center text-xs text-muted-foreground pb-2 pt-1">
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
