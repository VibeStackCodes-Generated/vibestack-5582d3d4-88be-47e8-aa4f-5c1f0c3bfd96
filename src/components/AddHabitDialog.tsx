import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HABIT_COLORS, type Frequency, type Habit } from "@/lib/habitData";
import { Plus, Check } from "lucide-react";
import { toast } from "sonner";

interface AddHabitDialogProps {
  onAdd: (habit: Habit) => void;
}

export function AddHabitDialog({ onAdd }: AddHabitDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [frequency, setFrequency] = useState<Frequency>("daily");
  const [color, setColor] = useState(HABIT_COLORS[0].value);
  const [customDays, setCustomDays] = useState<number[]>([]);

  const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handleSubmit = () => {
    if (!name.trim()) {
      toast.error("Please enter a habit name");
      return;
    }

    const newHabit: Habit = {
      id: Date.now().toString(),
      name: name.trim(),
      color,
      frequency,
      customDays: frequency === "custom" ? customDays : undefined,
      createdAt: new Date().toISOString().split("T")[0],
      completions: {},
    };

    onAdd(newHabit);
    toast.success(`"${name}" added to your habits!`);
    setName("");
    setFrequency("daily");
    setColor(HABIT_COLORS[0].value);
    setCustomDays([]);
    setOpen(false);
  };

  const toggleDay = (day: number) => {
    setCustomDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all">
          <Plus className="h-4 w-4" />
          Add Habit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl">Create New Habit</DialogTitle>
        </DialogHeader>
        <div className="space-y-5 py-4">
          <div className="space-y-2">
            <Label htmlFor="habit-name" className="text-sm font-medium">Habit Name</Label>
            <Input
              id="habit-name"
              placeholder="e.g., Morning Yoga, Read 20 pages..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-11"
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Frequency</Label>
            <Select value={frequency} onValueChange={(v) => setFrequency(v as Frequency)}>
              <SelectTrigger className="h-11">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Every Day</SelectItem>
                <SelectItem value="weekdays">Weekdays Only</SelectItem>
                <SelectItem value="custom">Custom Days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {frequency === "custom" && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Select Days</Label>
              <div className="flex gap-1.5">
                {dayLabels.map((label, index) => (
                  <button
                    key={index}
                    onClick={() => toggleDay(index)}
                    className={`flex-1 h-9 rounded-lg text-xs font-medium transition-all ${
                      customDays.includes(index)
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-sm font-medium">Color</Label>
            <div className="flex gap-2.5 flex-wrap">
              {HABIT_COLORS.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  className={`w-9 h-9 rounded-full transition-all flex items-center justify-center ${
                    color === c.value
                      ? "ring-2 ring-offset-2 ring-gray-400 scale-110"
                      : "hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                >
                  {color === c.value && <Check className="h-4 w-4 text-white" />}
                </button>
              ))}
            </div>
          </div>

          {name && (
            <div className="p-3 rounded-xl bg-muted/50 border border-border/50">
              <p className="text-xs text-muted-foreground mb-1">Preview</p>
              <div className="flex items-center gap-2">
                <div className="w-3 h-8 rounded-full" style={{ backgroundColor: color }} />
                <div>
                  <p className="font-medium text-sm">{name}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{frequency}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleSubmit} className="gap-1">
            <Plus className="h-4 w-4" />
            Add Habit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
