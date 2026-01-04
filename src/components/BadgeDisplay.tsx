import { Badge } from "../components/ui/badge";

interface BadgeDisplayProps {
  badges: string[];
}

export function BadgeDisplay({ badges }: BadgeDisplayProps) {
  const badgeIcons = {
    "First Step": "🌟",
    "7-Day Clean Streak": "🔥",
    "Mindful Warrior": "🛡️",
  };

  if (badges.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-sm text-gray-500">Complete tasks to earn badges!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Your Achievements</h3>
      <div className="flex flex-wrap gap-2">
        {badges.map((badge) => (
          <Badge
            key={badge}
            variant="outline"
            className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300 text-gray-800 px-3 py-1"
          >
            <span className="mr-1">{badgeIcons[badge as keyof typeof badgeIcons] || "🏆"}</span>
            {badge}
          </Badge>
        ))}
      </div>
    </div>
  );
}