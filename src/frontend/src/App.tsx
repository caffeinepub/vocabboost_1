import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import BottomNav from "./components/BottomNav";
import Browse from "./pages/Browse";
import Favorites from "./pages/Favorites";
import Flashcards from "./pages/Flashcards";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";

export type Tab = "home" | "flashcards" | "quiz" | "browse" | "favorites";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto relative">
        <main className="flex-1 overflow-y-auto pb-24">
          {activeTab === "home" && <Home onNavigate={setActiveTab} />}
          {activeTab === "flashcards" && <Flashcards />}
          {activeTab === "quiz" && <Quiz />}
          {activeTab === "browse" && <Browse />}
          {activeTab === "favorites" && <Favorites />}
        </main>
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
