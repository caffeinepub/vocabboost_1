export function categoryColor(category: string): { bg: string; text: string } {
  const map: Record<string, { bg: string; text: string }> = {
    Science: { bg: "oklch(0.92 0.06 220)", text: "oklch(0.32 0.12 220)" },
    Art: { bg: "oklch(0.93 0.06 300)", text: "oklch(0.35 0.14 300)" },
    Literature: { bg: "oklch(0.93 0.05 60)", text: "oklch(0.40 0.12 60)" },
    Philosophy: { bg: "oklch(0.91 0.05 280)", text: "oklch(0.38 0.12 280)" },
    History: { bg: "oklch(0.93 0.05 40)", text: "oklch(0.42 0.10 40)" },
    Technology: { bg: "oklch(0.92 0.06 200)", text: "oklch(0.35 0.12 200)" },
    Business: { bg: "oklch(0.92 0.05 150)", text: "oklch(0.35 0.12 155)" },
    Psychology: { bg: "oklch(0.93 0.05 350)", text: "oklch(0.40 0.12 355)" },
    Nature: { bg: "oklch(0.93 0.06 140)", text: "oklch(0.35 0.13 140)" },
    Medicine: { bg: "oklch(0.93 0.04 20)", text: "oklch(0.40 0.10 20)" },
  };
  return (
    map[category] ?? {
      bg: "oklch(0.93 0.03 170)",
      text: "oklch(0.35 0.10 170)",
    }
  );
}
