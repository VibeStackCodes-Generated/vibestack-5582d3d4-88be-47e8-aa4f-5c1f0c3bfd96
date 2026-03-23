import { format, subDays, getDay } from "date-fns";
import { type Habit, getStreak } from "@/lib/habitData";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Flame, CheckCircle2, TrendingUp } from "lucide-react";

interface StatsCardsProps {
  habits: Habit[];
}

export function StatsCards({ habits }: StatsCardsProps) {
  const today = new Date();
  const todayStr = format(today, "yyyy-MM-dd");

  const completedToday = habits.filter(h => h.completions[todayStr]).length;
  const totalToday = habits.filter(h => {
    if (h.frequency === "weekdays") {
      const day = getDay(today);
      return day !== 0 && day !== 6;
    }
    return true;
  }).length;

  const longestStreak = Math.max(...habits.map(h => getStreak(h)), 0);

  let totalCompleted = 0;
  habits.forEach(h => {
    totalCompleted += Object.values(h.completions).filter(Boolean).length;
  });

  let weeklyTotal = 0;
  let weeklyCompleted = 0;
  for (let i = 0; i < 7; i++) {
    const date = subDays(today, i);
    const dateStr = format(date, "yyyy-MM-dd");
    habits.forEach(h => {
      const dayOfWeek = getDay(date);
      if (h.frequency === "weekdays" && (dayOfWeek === 0 || dayOfWeek === 6)) return;
      weeklyTotal++;
      if (h.completions[dateStr]) weeklyCompleted++;
    });
  }
  const weeklyRate = weeklyTotal > 0 ? Math.round((weeklyCompleted / weeklyTotal) * 100) : 0;

  const stats = [
    {
      label: "Today's Progress",
      value: `${completedToday}/${totalToday}`,
      icon: CheckCircle2,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Best Streak",
      value: `${longestStreak} days`,
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      label: "Total Check-ins",
      value: totalCompleted.toLocaleString(),
      icon: Target,
      color: "text-blue-500",
      bg: "bg-blue-50",
    },
    {
      label: "Weekly Rate",
      value: `${weeklyRate}%`,
      icon: TrendingUp,
      color: "text-green-500",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-[11px] text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
