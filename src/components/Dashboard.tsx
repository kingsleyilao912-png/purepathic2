import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Shield, Heart, Star, Zap, Target } from "lucide-react";

interface UserState {
  xp: number;
  level: number;
  streak: number;
  completedTasks: string[];
  badges: string[];
  lastTaskDate: string | null;
}

interface DashboardProps {
  userState: UserState;
  onStartQuest: () => void;
  onSafeHaven: () => void;
}

export function Dashboard({ userState, onStartQuest, onSafeHaven }: DashboardProps) {
  const xpToNext = userState.level * 100;
  const progress = (userState.xp / xpToNext) * 100;

  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case "First Step": return "🌟";
      case "7-Day Clean Streak": return "🔥";
      case "Mindful Warrior": return "🛡️";
      default: return "🏆";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4">
      <div className="max-w-md mx-auto">
        <Card className="shadow-lg border-none">
          <CardHeader className="text-center pb-4">
            <div className="flex justify-center mb-2">
              <Shield className="w-12 h-12 text-blue-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">Purepathic</CardTitle>
            <p className="text-sm text-gray-600">Your journey to inner strength</p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* XP Progress */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Level {userState.level}</span>
                <span className="text-sm text-gray-600">{userState.xp}/{xpToNext} XP</span>
              </div>
              <Progress value={progress} className="h-3" />
              <div className="flex justify-center mt-2">
                <Zap className="w-5 h-5 text-yellow-500" />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">🔥</div>
                  <div className="text-2xl font-bold text-orange-600">{userState.streak}</div>
                  <div className="text-xs text-gray-600">Day Streak</div>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-1">✅</div>
                  <div className="text-2xl font-bold text-green-600">{userState.completedTasks.length}</div>
                  <div className="text-xs text-gray-600">Tasks Done</div>
                </CardContent>
              </Card>
            </div>

            {/* Badges */}
            {userState.badges.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-700">Achievements</h3>
                <div className="flex flex-wrap gap-2">
                  {userState.badges.map((badge) => (
                    <Badge key={badge} variant="outline" className="bg-white text-gray-800 border-gray-300">
                      {getBadgeIcon(badge)} {badge}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={onStartQuest}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 text-lg rounded-xl shadow-lg transform transition hover:scale-105"
              >
                <Target className="w-5 h-5 mr-2" />
                Start Daily Quest
              </Button>

              <Button
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
                onClick={onSafeHaven}
              >
                <Heart className="w-4 h-4 mr-2" />
                I Need Help — Safe Haven
              </Button>
            </div>

            {/* Motivational Message */}
            <div className="text-center">
              <p className="text-xs text-gray-500 italic">
                {userState.streak > 0 
                  ? `🔥 ${userState.streak}-day streak! Keep going!` 
                  : "Start your first streak today. You've got this!"}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}