import { startOfMonth, endOfMonth, eachDayOfInterval, format, subDays, differenceInDays, isWeekend, getDay } from "date-fns";

export type Frequency = "daily" | "weekdays" | "custom";

export interface Habit {
  id: string;
  name: string;
  color: string;
  frequency: Frequency;
  customDays?: number[];
  createdAt: string;
  completions: Record<string, boolean>;
}

export const HABIT_COLORS = [
  { name: "Teal", value: "#319795" },
  { name: "Blue", value: "#3182CE" },
  { name: "Purple", value: "#805AD5" },
  { name: "Pink", value: "#D53F8C" },
  { name: "Orange", value: "#DD6B20" },
  { name: "Green", value: "#38A169" },
  { name: "Red", value: "#E53E3E" },
  { name: "Yellow", value: "#D69E2E" },
];

const today = new Date();
const todayStr = format(today, "yyyy-MM-dd");

function generateCompletions(daysBack: number, completionRate: number, frequency: Frequency): Record<string, boolean> {
  const completions: Record<string, boolean> = {};
  for (let i = 1; i <= daysBack; i++) {
    const date = subDays(today, i);
    const dateStr = format(date, "yyyy-MM-dd");
    const dayOfWeek = getDay(date);
    
    if (frequency === "weekdays" && (dayOfWeek === 0 || dayOfWeek === 6)) continue;
    
    const rand = Math.random();
    const streakBoost = i < 7 ? 0.15 : 0;
    completions[dateStr] = rand < (completionRate + streakBoost);
  }
  return completions;
}

function calculateStreak(habit: Habit): number {
  let streak = 0;
  let checkDate = subDays(today, 1);
  
  if (habit.completions[todayStr]) {
    streak = 1;
    checkDate = subDays(today, 1);
  }
  
  for (let i = 0; i < 365; i++) {
    const dateStr = format(checkDate, "yyyy-MM-dd");
    const dayOfWeek = getDay(checkDate);
    
    if (habit.frequency === "weekdays" && (dayOfWeek === 0 || dayOfWeek === 6)) {
      checkDate = subDays(checkDate, 1);
      continue;
    }
    
    if (habit.completions[dateStr]) {
      streak++;
      checkDate = subDays(checkDate, 1);
    } else {
      break;
    }
  }
  
  return streak;
}

function calculateCompletionRate(habit: Habit): number {
  let total = 0;
  let completed = 0;
  
  for (let i = 0; i < 30; i++) {
    const date = subDays(today, i);
    const dateStr = format(date, "yyyy-MM-dd");
    const dayOfWeek = getDay(date);
    
    if (habit.frequency === "weekdays" && (dayOfWeek === 0 || dayOfWeek === 6)) continue;
    
    total++;
    if (habit.completions[dateStr]) completed++;
  }
  
  return total > 0 ? Math.round((completed / total) * 100) : 0;
}

export function getStreak(habit: Habit): number {
  return calculateStreak(habit);
}

export function getCompletionRate(habit: Habit): number {
  return calculateCompletionRate(habit);
}

export function getMonthGrid(year: number, month: number): string[] {
  const start = startOfMonth(new Date(year, month));
  const end = endOfMonth(new Date(year, month));
  return eachDayOfInterval({ start, end }).map(d => format(d, "yyyy-MM-dd"));
}

export function getIntensity(habits: Habit[], dateStr: string): number {
  if (habits.length === 0) return 0;
  const completed = habits.filter(h => h.completions[dateStr]).length;
  const ratio = completed / habits.length;
  if (ratio === 0) return 0;
  if (ratio <= 0.25) return 1;
  if (ratio <= 0.5) return 2;
  if (ratio <= 0.75) return 3;
  return 4;
}

export function getWeeklySummary(habits: Habit[]): { day: string; rate: number; label: string }[] {
  const result = [];
  for (let i = 6; i >= 0; i--) {
    const date = subDays(today, i);
    const dateStr = format(date, "yyyy-MM-dd");
    const label = format(date, "EEE");
    
    let total = 0;
    let completed = 0;
    
    habits.forEach(h => {
      const dayOfWeek = getDay(date);
      if (h.frequency === "weekdays" && (dayOfWeek === 0 || dayOfWeek === 6)) return;
      total++;
      if (h.completions[dateStr]) completed++;
    });
    
    result.push({
      day: dateStr,
      rate: total > 0 ? Math.round((completed / total) * 100) : 0,
      label,
    });
  }
  return result;
}

export const defaultHabits: Habit[] = [
  {
    id: "1",
    name: "Morning Meditation",
    color: "#319795",
    frequency: "daily",
    createdAt: format(subDays(today, 45), "yyyy-MM-dd"),
    completions: { ...generateCompletions(45, 0.78, "daily"), [todayStr]: true },
  },
  {
    id: "2",
    name: "Read 30 Minutes",
    color: "#3182CE",
    frequency: "daily",
    createdAt: format(subDays(today, 60), "yyyy-MM-dd"),
    completions: { ...generateCompletions(60, 0.65, "daily") },
  },
  {
    id: "3",
    name: "Exercise",
    color: "#38A169",
    frequency: "weekdays",
    createdAt: format(subDays(today, 90), "yyyy-MM-dd"),
    completions: { ...generateCompletions(90, 0.72, "weekdays"), [todayStr]: true },
  },
  {
    id: "4",
    name: "Drink 8 Glasses Water",
    color: "#805AD5",
    frequency: "daily",
    createdAt: format(subDays(today, 30), "yyyy-MM-dd"),
    completions: { ...generateCompletions(30, 0.85, "daily"), [todayStr]: true },
  },
  {
    id: "5",
    name: "Journal Entry",
    color: "#D53F8C",
    frequency: "daily",
    createdAt: format(subDays(today, 40), "yyyy-MM-dd"),
    completions: { ...generateCompletions(40, 0.55, "daily") },
  },
  {
    id: "6",
    name: "No Social Media",
    color: "#DD6B20",
    frequency: "weekdays",
    createdAt: format(subDays(today, 25), "yyyy-MM-dd"),
    completions: { ...generateCompletions(25, 0.6, "weekdays") },
  },
];
