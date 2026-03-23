import { useState, useCallback } from "react";
import { format } from "date-fns";
import { defaultHabits, type Habit } from "@/lib/habitData";
import { ContributionGrid } from "@/components/ContributionGrid";
import { HabitList } from "@/components/HabitList";
import { WeeklySummary } from "@/components/WeeklySummary";
import { AddHabitDialog } from "@/components/AddHabitDialog";
import { StatsCards } from "@/components/StatsCards";
import { Sparkles } from "lucide-react";

export default function Index() {
  const [habits, setHabits] = useState<Habit[]>(defaultHabits);
  const todayStr = format(new Date(), "yyyy-MM-dd");

  const handleToggle = useCallback((habitId: string) => {
    setHabits(prev =>
      prev.map(h => {
        if (h.id !== habitId) return h;
        const newCompletions = { ...h.completions };
        if (newCompletions[todayStr]) {
          delete newCompletions[todayStr];
        } else {
          newCompletions[todayStr] = true;
        }
        return { ...h, completions: newCompletions };
      })
    );
  }, [todayStr]);

  const handleAddHabit = useCallback((habit: Habit) => {
    setHabits(prev => [...prev, habit]);
  }, []);

  const completedToday = habits.filter(h => h.completions[todayStr]).length;
  const totalHabits = habits.length;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/25">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">HabitFlow</h1>
              <p className="text-[11px] text-muted-foreground -mt-0.5">
                {format(new Date(), "EEEE, MMMM d")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-muted/60 rounded-full px-4 py-2">
              <div className="flex -space-x-1">
                {Array.from({ length: Math.min(completedToday, 5) }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-primary border border-white"
                  />
                ))}
                {Array.from({ length: Math.min(totalHabits - completedToday, 5) }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20 border border-white"
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {completedToday}/{totalHabits} done
              </span>
            </div>
            <AddHabitDialog onAdd={handleAddHabit} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Stats Row */}
        <StatsCards habits={habits} />

        {/* Contribution Grid */}
        <ContributionGrid habits={habits} />

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3">
            <HabitList habits={habits} onToggle={handleToggle} />
          </div>
          <div className="lg:col-span-2">
            <WeeklySummary habits={habits} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center text-xs text-muted-foreground">
          <p>Build better habits, one day at a time ✨</p>
        </div>
      </footer>
    </div>
  );
}
