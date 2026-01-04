import { Progress } from "../components/ui/progress";
import { Star } from "lucide-react";

interface XPProgressProps {
  xp: number;
  level: number;
}

export function XPProgress({ xp, level }: XPProgressProps) {
  const xpToNext = level * 100;
  const currentLevelXP = (level - 1) * 100;
  const progressXP = xp - currentLevelXP;
  const progress = (progressXP / 100) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Star className="w-5 h-5 text-yellow-500" />
          <span className="font-semibold text-gray-800">Level {level}</span>
        </div>
        <span className="text-sm font-medium text-gray-600">
          {progressXP}/100 XP
        </span>
      </div>
      <Progress value={progress} className="h-3 bg-gray-200" />
      <div className="text-xs text-gray-500 text-center">
        {xp} total XP earned
      </div>
    </div>
  );
}