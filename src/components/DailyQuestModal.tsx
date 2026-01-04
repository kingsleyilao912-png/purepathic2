import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Progress } from "../components/ui/progress";
import { dailyTasks, Task } from "../utils/tasks";
import { Check, Clock, Brain, Heart, X } from "lucide-react";

interface DailyQuestModalProps {
  onClose: () => void;
  onTaskComplete: (taskId: string, xp: number) => void;
  completedTasks: string[];
}

export function DailyQuestModal({ onClose, onTaskComplete, completedTasks }: DailyQuestModalProps) {
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [triggerType, setTriggerType] = useState("");
  const [journalText, setJournalText] = useState("");
  const [breathingProgress, setBreathingProgress] = useState(0);
  const [isBreathing, setIsBreathing] = useState(false);

  const currentTask = dailyTasks[currentTaskIndex];
  const isTaskCompleted = completedTasks.includes(currentTask.id);

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'trigger-log': return <Brain className="w-5 h-5" />;
      case 'breathing': return <Clock className="w-5 h-5" />;
      case 'journal': return <Heart className="w-5 h-5" />;
      case 'affirmation': return <Check className="w-5 h-5" />;
      default: return <Check className="w-5 h-5" />;
    }
  };

  const handleCompleteTask = () => {
    if (!isTaskCompleted) {
      onTaskComplete(currentTask.id, currentTask.xp);
    }
    
    if (currentTaskIndex < dailyTasks.length - 1) {
      setCurrentTaskIndex(currentTaskIndex + 1);
      // Reset state for next task
      setTriggerType("");
      setJournalText("");
      setBreathingProgress(0);
      setIsBreathing(false);
    } else {
      onClose();
    }
  };

  const startBreathing = () => {
    setIsBreathing(true);
    setBreathingProgress(0);
    
    const interval = setInterval(() => {
      setBreathingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsBreathing(false);
          return 100;
        }
        return prev + 10;
      });
    }, 600);
  };

  const renderTaskContent = () => {
    switch (currentTask.type) {
      case 'trigger-log':
        return (
          <div className="space-y-4">
            <RadioGroup value={triggerType} onValueChange={setTriggerType}>
              {["Stress", "Boredom", "Loneliness", "Anxiety", "Habit", "Other"].map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="cursor-pointer">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );

      case 'breathing':
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-600">Breathe in for 4, hold for 4, out for 6</p>
            <Progress value={breathingProgress} className="h-3" />
            {!isBreathing && breathingProgress === 0 && (
              <Button onClick={startBreathing} className="w-full">
                Start Breathing Exercise
              </Button>
            )}
            {isBreathing && (
              <div className="text-center py-4">
                <div className="text-2xl font-bold text-blue-600 animate-pulse">
                  {breathingProgress < 33 ? "Breathe In..." : breathingProgress < 66 ? "Hold..." : "Breathe Out..."}
                </div>
              </div>
            )}
            {breathingProgress === 100 && (
              <p className="text-center text-green-600 font-medium">✓ Exercise Complete!</p>
            )}
          </div>
        );

      case 'journal':
        return (
          <div className="space-y-4">
            <Textarea
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="What did I feel before the urge? What do I need instead?"
              className="min-h-[100px]"
            />
          </div>
        );

      case 'affirmation':
        return (
          <div className="space-y-4 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
              <p className="text-lg font-medium text-gray-700 mb-4">
                "I am not my urges. I choose peace."
              </p>
              <p className="text-sm text-gray-600">
                Repeat this affirmation 3 times aloud
              </p>
            </div>
            <div className="flex justify-center space-x-2">
              {[1, 2, 3].map((num) => (
                <div
                  key={num}
                  className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium"
                >
                  {num}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canComplete = () => {
    switch (currentTask.type) {
      case 'trigger-log': return triggerType !== "";
      case 'breathing': return breathingProgress === 100;
      case 'journal': return journalText.length > 10;
      case 'affirmation': return true;
      default: return false;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={onClose}
      />
      <div className="relative z-50 bg-white rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            {getTaskIcon(currentTask.type)}
            <h2 className="text-xl font-semibold">{currentTask.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                {currentTask.description}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderTaskContent()}
            </CardContent>
          </Card>

          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-xs text-blue-700">
              <strong>CBT Principle:</strong> {currentTask.cbtPrinciple}
            </p>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Task {currentTaskIndex + 1} of {dailyTasks.length}
            </span>
            <span className="text-sm font-medium text-green-600">
              +{currentTask.xp} XP
            </span>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
            >
              Close
            </Button>
            <Button
              onClick={handleCompleteTask}
              disabled={!canComplete() && !isTaskCompleted}
              className="flex-1"
            >
              {isTaskCompleted ? "Next Task" : "Complete Task"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}