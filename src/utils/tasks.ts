export type TaskType = 'trigger-log' | 'breathing' | 'journal' | 'affirmation';

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  xp: number;
  cbtPrinciple: string;
}

export const dailyTasks: Task[] = [
  {
    id: 'trigger-log',
    title: 'Log Your Trigger',
    description: 'Identify what led to the urge: stress? boredom? loneliness?',
    type: 'trigger-log',
    xp: 25,
    cbtPrinciple: 'Awareness breaks automatic patterns.',
  },
  {
    id: 'breathing',
    title: '5-Minute Breathing Exercise',
    description: 'Breathe in for 4, hold for 4, out for 6. Repeat 10 times.',
    type: 'breathing',
    xp: 25,
    cbtPrinciple: 'Regulating breath calms the nervous system.',
  },
  {
    id: 'journal',
    title: 'Journal Your Thoughts',
    description: 'Write: "What did I feel before the urge? What do I need instead?"',
    type: 'journal',
    xp: 25,
    cbtPrinciple: 'Naming emotions reduces their power.',
  },
  {
    id: 'affirmation',
    title: 'Repeat an Affirmation',
    description: 'Say aloud: "I am not my urges. I choose peace." 3x.',
    type: 'affirmation',
    xp: 25,
    cbtPrinciple: 'Repetition rewires self-talk.',
  },
];
