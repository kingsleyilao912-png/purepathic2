import React, { useState, useEffect } from "react";
import { Dashboard } from "./components/Dashboard";
import { SafeHaven } from "./components/SafeHaven";
import { DailyQuestModal } from "./components/DailyQuestModal";

// --- ALL-IN-ONE STORAGE LOGIC (No external file needed) ---
interface UserState {
  xp: number;
  level: number;
  streak: number;
  completedTasks: string[];
  badges: string[];
  lastTaskDate: string | null;
}

const STORAGE_KEY = "purepathic_user_state";

const loadState = (): UserState => {
  if (typeof window === "undefined") return { 
    xp: 0, 
    level: 1, 
    streak: 0,
    completedTasks: [],
    badges: [],
    lastTaskDate: null 
  };
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : { 
    xp: 0, 
    level: 1, 
    streak: 0,
    completedTasks: [],
    badges: [],
    lastTaskDate: null 
  };
};

const saveState = (state: UserState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};
// ---------------------------------------------------------

type View = "dashboard" | "safe-haven";

export default function App() {
  const [userState, setUserState] = useState<UserState>(loadState());
  const [currentView, setCurrentView] = useState<View>("dashboard");
  const [isQuestOpen, setIsQuestOpen] = useState(false);

  // Auto-save whenever state changes
  useEffect(() => {
    saveState(userState);
  }, [userState]);

  // Function to add XP and check for Level Up
  const handleAddXP = (amount: number, taskId?: string) => {
    setUserState((prev) => {
      const newState = { ...prev };
      const newXP = prev.xp + amount;
      const xpToLevel = prev.level * 100;
      
      // Add to completed tasks if taskId provided
      if (taskId && !newState.completedTasks.includes(taskId)) {
        newState.completedTasks.push(taskId);
      }
      
      // Check for badges
      if (newState.completedTasks.length === 1 && !newState.badges.includes("First Step")) {
        newState.badges.push("First Step");
      }
      
      if (newState.streak === 7 && !newState.badges.includes("7-Day Clean Streak")) {
        newState.badges.push("7-Day Clean Streak");
      }
      
      if (newState.completedTasks.length >= 30 && !newState.badges.includes("Mindful Warrior")) {
        newState.badges.push("Mindful Warrior");
      }
      
      // Check for level up
      if (newXP >= xpToLevel) {
        return {
          ...newState,
          xp: newXP - xpToLevel,
          level: prev.level + 1,
          streak: prev.streak + 1,
          lastTaskDate: new Date().toLocaleDateString(),
        };
      }
      
      return { 
        ...newState, 
        xp: newXP, 
        streak: prev.streak + 1,
        lastTaskDate: new Date().toLocaleDateString() 
      };
    });
    setIsQuestOpen(false);
    setCurrentView("dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {currentView === "dashboard" ? (
        <Dashboard 
          userState={userState} 
          onStartQuest={() => setIsQuestOpen(true)} 
          onSafeHaven={() => setCurrentView("safe-haven")}
        />
      ) : (
        <SafeHaven 
          onCompleteTask={() => handleAddXP(50)} 
          onBack={() => setCurrentView("dashboard")}
        />
      )}

      {isQuestOpen && (
        <DailyQuestModal 
          onClose={() => setIsQuestOpen(false)} 
          onTaskComplete={(taskId: string, xp: number) => handleAddXP(xp, taskId)}
          completedTasks={userState.completedTasks}
        />
      )}
    </div>
  );
}