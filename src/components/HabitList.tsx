import { format } from "date-fns";
import { type Habit, getStreak, getCompletionRate } from "@/lib/habitData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flame, ListChecks } from "lucide-react";

interface HabitListProps {
  habits: Habit[];
  onToggle: (habitId: string) => void;
}

export function HabitList({ habits, onToggle }: HabitListProps) {
  const todayStr = format(new Date(), "yyyy-MM-dd");

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <ListChecks className="h-5 w-5 text-primary" />
          Today's Habits
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-1">
        {habits.map((habit) => {
          const streak = getStreak(habit);
          const rate = getCompletionRate(habit);
          const isCompletedToday = !!habit.completions[todayStr];
          const frequencyLabel = habit.frequency === "daily" ? "Daily" : habit.frequency === "weekdays" ? "Weekdays" : "Custom";

          return (
            <div
              key={habit.id}
              className={`flex items-center gap-4 p-3.5 rounded-xl transition-all ${
                isCompletedToday
                  ? "bg-accent/60"
                  : "bg-transparent hover:bg-muted/50"
              }`}
            >
              <div
                className="w-3 h-10 rounded-full flex-shrink-0"
                style={{ backgroundColor: habit.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`font-medium text-sm ${
                    isCompletedToday ? "line-through text-muted-foreground" : ""
                  }`}>
                    {habit.name}
                  </span>
                  <Badge variant="secondary" className="text-[10px] px-1.5 py-0 h-4 font-normal">
                    {frequencyLabel}
                  </Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-orange-500" />
                    <span className="text-xs font-semibold text-orange-600">{streak}</span>
                    <span className="text-[10px] text-muted-foreground">day streak</span>
                  </div>
                  <div className="flex items-center gap-2 flex-1 max-w-[180px]">
                    <Progress value={rate} className="h-1.5" />
                    <span className="text-xs font-medium text-muted-foreground w-8 text-right">{rate}%</span>
                  </div>
                </div>
              </div>
              <Switch
                checked={isCompletedToday}
                onCheckedChange={() => onToggle(habit.id)}
                className="data-[state=checked]:bg-primary"
              />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
