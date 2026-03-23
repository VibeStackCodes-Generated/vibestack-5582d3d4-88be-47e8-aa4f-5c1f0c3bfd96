import { format, getDay, startOfMonth, subMonths } from "date-fns";
import { getMonthGrid, getIntensity, type Habit } from "@/lib/habitData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { CalendarDays } from "lucide-react";

interface ContributionGridProps {
  habits: Habit[];
}

export function ContributionGrid({ habits }: ContributionGridProps) {
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const todayStr = format(today, "yyyy-MM-dd");

  const months = [];
  for (let i = 2; i >= 0; i--) {
    const d = subMonths(today, i);
    months.push({ year: d.getFullYear(), month: d.getMonth() });
  }

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <CalendarDays className="h-5 w-5 text-primary" />
          Activity Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-6 overflow-x-auto pb-2">
          {months.map(({ year, month }) => {
            const days = getMonthGrid(year, month);
            const monthLabel = format(new Date(year, month), "MMM yyyy");
            const firstDayOffset = getDay(new Date(year, month, 1));

            return (
              <div key={`${year}-${month}`} className="flex-shrink-0">
                <p className="text-xs font-medium text-muted-foreground mb-2">{monthLabel}</p>
                <div className="grid grid-cols-7 gap-[3px]">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                    <div key={i} className="w-[18px] h-[18px] flex items-center justify-center">
                      <span className="text-[9px] text-muted-foreground font-medium">{d}</span>
                    </div>
                  ))}
                  {Array.from({ length: firstDayOffset }).map((_, i) => (
                    <div key={`empty-${i}`} className="w-[18px] h-[18px]" />
                  ))}
                  <TooltipProvider delayDuration={100}>
                    {days.map((dateStr) => {
                      const intensity = getIntensity(habits, dateStr);
                      const completedCount = habits.filter(h => h.completions[dateStr]).length;
                      const isToday = dateStr === todayStr;

                      return (
                        <Tooltip key={dateStr}>
                          <TooltipTrigger asChild>
                            <div
                              className={`w-[18px] h-[18px] rounded-[3px] habit-intensity-${intensity} transition-colors cursor-pointer ${
                                isToday ? "ring-2 ring-primary ring-offset-1" : ""
                              }`}
                            />
                          </TooltipTrigger>
                          <TooltipContent side="top" className="text-xs">
                            <p className="font-medium">{format(new Date(dateStr + "T12:00:00"), "MMM d, yyyy")}</p>
                            <p className="text-muted-foreground">{completedCount}/{habits.length} habits completed</p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    })}
                  </TooltipProvider>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-1.5 mt-4 justify-end">
          <span className="text-[10px] text-muted-foreground mr-1">Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <div key={level} className={`w-3 h-3 rounded-[2px] habit-intensity-${level}`} />
          ))}
          <span className="text-[10px] text-muted-foreground ml-1">More</span>
        </div>
      </CardContent>
    </Card>
  );
}
