import { type Habit, getWeeklySummary } from "@/lib/habitData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

interface WeeklySummaryProps {
  habits: Habit[];
}

export function WeeklySummary({ habits }: WeeklySummaryProps) {
  const data = getWeeklySummary(habits);
  const avgRate = data.length > 0 ? Math.round(data.reduce((sum, d) => sum + d.rate, 0) / data.length) : 0;
  const todayRate = data[data.length - 1]?.rate ?? 0;
  const yesterdayRate = data[data.length - 2]?.rate ?? 0;
  const trend = todayRate - yesterdayRate;

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-lg font-semibold">
            <TrendingUp className="h-5 w-5 text-primary" />
            Weekly Summary
          </span>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-2xl font-bold text-primary">{avgRate}%</p>
              <p className="text-[10px] text-muted-foreground">avg completion</p>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tealGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(173, 58%, 39%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(173, 58%, 39%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 93%)" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: "hsl(210, 10%, 45%)" }}
                axisLine={{ stroke: "hsl(210, 15%, 90%)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "hsl(210, 10%, 45%)" }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid hsl(210, 15%, 90%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                }}
                formatter={(value: number) => [`${value}%`, "Completion"]}
              />
              <Area
                type="monotone"
                dataKey="rate"
                stroke="hsl(173, 58%, 39%)"
                strokeWidth={2.5}
                fill="url(#tealGradient)"
                dot={{ fill: "hsl(173, 58%, 39%)", strokeWidth: 2, r: 4, stroke: "white" }}
                activeDot={{ r: 6, stroke: "white", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-center gap-1 mt-2">
          <span className={`text-xs font-medium ${
            trend > 0 ? "text-green-600" : trend < 0 ? "text-red-500" : "text-muted-foreground"
          }`}>
            {trend > 0 ? "↑" : trend < 0 ? "↓" : "→"} {Math.abs(trend)}% vs yesterday
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
