import {
  ActivityLevelId,
  ExerciseItem,
  FitnessGoalId,
  HealthReminderItem,
  WeeklyWorkoutDay,
} from '../types/healthTools';

export const PRIMARY_SYMPTOM_OPTIONS = [
  { id: 'fatigue', label: 'Fatigue or low afternoon energy', urgent: false },
  { id: 'bloating', label: 'Digestive bloating or discomfort', urgent: false },
  { id: 'headache', label: 'Mild tension headache', urgent: false },
  { id: 'soreness', label: 'Muscle soreness or stiffness', urgent: false },
  { id: 'sleep', label: 'Restless or poor sleep quality', urgent: false },
  { id: 'dizziness', label: 'Dizziness or lightheadedness', urgent: false },
  { id: 'nausea', label: 'Mild nausea or appetite shift', urgent: false },
  { id: 'chest-pain', label: 'Chest pain, tightness, or pressure', urgent: true },
  { id: 'breathing', label: 'Shortness of breath at rest', urgent: true },
];

export const ONSET_OPTIONS = [
  { id: 'today' as const, label: 'Started today (within 24 hours)' },
  { id: '2-3-days' as const, label: '2 to 3 days ago' },
  { id: '4-7-days' as const, label: '4 to 7 days ago' },
  { id: 'over-week' as const, label: 'More than 1 week ago' },
  { id: 'recurring' as const, label: 'Recurring / intermittent pattern' },
];

export const ADDITIONAL_SYMPTOM_OPTIONS = [
  { id: 'dehydration', label: 'Dry mouth or low fluid intake', urgent: false },
  { id: 'fever', label: 'High fever or persistent chills', urgent: true },
  { id: 'diet-change', label: 'Recent change in diet or meal timing', urgent: false },
  { id: 'stress', label: 'Elevated stress or heavy workload', urgent: false },
  { id: 'fainting', label: 'Near-fainting or sudden confusion', urgent: true },
  { id: 'none', label: 'None of the above', urgent: false },
];

export const FITNESS_GOALS: Array<{
  id: FitnessGoalId;
  title: string;
  summary: string;
}> = [
  {
    id: 'fat-loss',
    title: 'Fat Loss & Conditioning',
    summary: 'Zone 2 aerobic volume paired with full-body resistance circuits.',
  },
  {
    id: 'strength',
    title: 'Strength & Muscle',
    summary: 'Progressive compound lifting balanced with recovery mobility.',
  },
  {
    id: 'endurance',
    title: 'Endurance & Cardio',
    summary: 'Structured aerobic base building and interval conditioning.',
  },
  {
    id: 'mobility',
    title: 'Mobility & Recovery',
    summary: 'Joint range of motion, core stability, and active decompression.',
  },
];

export const ACTIVITY_LEVELS: Array<{
  id: ActivityLevelId;
  label: string;
  weeklyTarget: string;
}> = [
  { id: 'beginner', label: 'Beginner', weeklyTarget: '2–3 sessions / week' },
  { id: 'intermediate', label: 'Intermediate', weeklyTarget: '4–5 sessions / week' },
  { id: 'active', label: 'Active', weeklyTarget: '5–6 sessions / week' },
];

export const INITIAL_WEEKLY_SCHEDULE: Record<FitnessGoalId, WeeklyWorkoutDay[]> = {
  'fat-loss': [
    { day: 'Monday', shortDay: 'Mon', focus: 'Full-Body Resistance', category: 'Strength', durationMin: 40, estimatedKcal: 310, completed: true },
    { day: 'Tuesday', shortDay: 'Tue', focus: 'Zone 2 Brisk Walk', category: 'Cardio', durationMin: 35, estimatedKcal: 240, completed: false },
    { day: 'Wednesday', shortDay: 'Wed', focus: 'Core & Hip Mobility', category: 'Core', durationMin: 25, estimatedKcal: 140, completed: false },
    { day: 'Thursday', shortDay: 'Thu', focus: 'Upper & Lower Circuit', category: 'Strength', durationMin: 40, estimatedKcal: 325, completed: false },
    { day: 'Friday', shortDay: 'Fri', focus: 'Cycling Intervals', category: 'Cardio', durationMin: 30, estimatedKcal: 290, completed: false },
    { day: 'Saturday', shortDay: 'Sat', focus: 'Thoracic & Hamstring Flow', category: 'Mobility', durationMin: 25, estimatedKcal: 110, completed: false },
    { day: 'Sunday', shortDay: 'Sun', focus: 'Rest & Light Walk', category: 'Rest', durationMin: 20, estimatedKcal: 90, completed: false },
  ],
  strength: [
    { day: 'Monday', shortDay: 'Mon', focus: 'Lower Body Strength', category: 'Strength', durationMin: 50, estimatedKcal: 360, completed: true },
    { day: 'Tuesday', shortDay: 'Tue', focus: 'Upper Push & Pull', category: 'Strength', durationMin: 45, estimatedKcal: 320, completed: false },
    { day: 'Wednesday', shortDay: 'Wed', focus: 'Active Recovery Mobility', category: 'Mobility', durationMin: 25, estimatedKcal: 110, completed: false },
    { day: 'Thursday', shortDay: 'Thu', focus: 'Posterior Chain & Core', category: 'Core', durationMin: 40, estimatedKcal: 280, completed: false },
    { day: 'Friday', shortDay: 'Fri', focus: 'Full-Body Hypertrophy', category: 'Strength', durationMin: 50, estimatedKcal: 370, completed: false },
    { day: 'Saturday', shortDay: 'Sat', focus: 'Zone 2 Steady Cardio', category: 'Cardio', durationMin: 30, estimatedKcal: 230, completed: false },
    { day: 'Sunday', shortDay: 'Sun', focus: 'Complete Rest Day', category: 'Rest', durationMin: 0, estimatedKcal: 0, completed: false },
  ],
  endurance: [
    { day: 'Monday', shortDay: 'Mon', focus: 'Aerobic Base Run/Walk', category: 'Cardio', durationMin: 40, estimatedKcal: 350, completed: true },
    { day: 'Tuesday', shortDay: 'Tue', focus: 'Runner Strength & Glutes', category: 'Strength', durationMin: 35, estimatedKcal: 260, completed: false },
    { day: 'Wednesday', shortDay: 'Wed', focus: 'Tempo Conditioning', category: 'Cardio', durationMin: 35, estimatedKcal: 340, completed: false },
    { day: 'Thursday', shortDay: 'Thu', focus: 'Ankle & Hip Mobility', category: 'Mobility', durationMin: 25, estimatedKcal: 105, completed: false },
    { day: 'Friday', shortDay: 'Fri', focus: 'Core Stability Circuit', category: 'Core', durationMin: 25, estimatedKcal: 165, completed: false },
    { day: 'Saturday', shortDay: 'Sat', focus: 'Long Zone 2 Session', category: 'Cardio', durationMin: 55, estimatedKcal: 460, completed: false },
    { day: 'Sunday', shortDay: 'Sun', focus: 'Rest & Stretching', category: 'Rest', durationMin: 15, estimatedKcal: 60, completed: false },
  ],
  mobility: [
    { day: 'Monday', shortDay: 'Mon', focus: 'Spine & Shoulder Flow', category: 'Mobility', durationMin: 30, estimatedKcal: 120, completed: true },
    { day: 'Tuesday', shortDay: 'Tue', focus: 'Core & Posture Control', category: 'Core', durationMin: 25, estimatedKcal: 150, completed: false },
    { day: 'Wednesday', shortDay: 'Wed', focus: 'Low-Impact Brisk Walk', category: 'Cardio', durationMin: 30, estimatedKcal: 195, completed: false },
    { day: 'Thursday', shortDay: 'Thu', focus: 'Hip & Ankle Mobility', category: 'Mobility', durationMin: 30, estimatedKcal: 125, completed: false },
    { day: 'Friday', shortDay: 'Fri', focus: 'Light Resistance Balance', category: 'Strength', durationMin: 30, estimatedKcal: 210, completed: false },
    { day: 'Saturday', shortDay: 'Sat', focus: 'Restorative Stretch', category: 'Mobility', durationMin: 25, estimatedKcal: 95, completed: false },
    { day: 'Sunday', shortDay: 'Sun', focus: 'Rest Day', category: 'Rest', durationMin: 0, estimatedKcal: 0, completed: false },
  ],
};

export const EXERCISE_LIBRARY: ExerciseItem[] = [
  {
    id: 'ex-1',
    name: 'Goblet Squat & Overhead Press',
    category: 'Strength',
    targetArea: 'Quads, Glutes & Shoulders',
    prescription: '3 sets × 10–12 reps',
    durationMin: 15,
    estimatedKcal: 130,
    intensity: 'Moderate',
    goalTags: ['fat-loss', 'strength'],
  },
  {
    id: 'ex-2',
    name: 'Romanian Deadlift & Bent Row',
    category: 'Strength',
    targetArea: 'Hamstrings & Upper Back',
    prescription: '3 sets × 10 reps',
    durationMin: 18,
    estimatedKcal: 145,
    intensity: 'Vigorous',
    goalTags: ['strength', 'fat-loss'],
  },
  {
    id: 'ex-3',
    name: 'Zone 2 Incline Treadmill Walk',
    category: 'Cardio',
    targetArea: 'Aerobic Base & Heart Health',
    prescription: '30 min steady pace (65% HRmax)',
    durationMin: 30,
    estimatedKcal: 220,
    intensity: 'Moderate',
    goalTags: ['fat-loss', 'endurance', 'mobility'],
  },
  {
    id: 'ex-4',
    name: 'Stationary Bike Intervals',
    category: 'Cardio',
    targetArea: 'Cardiorespiratory Capacity',
    prescription: '6 × 1 min brisk / 2 min easy',
    durationMin: 24,
    estimatedKcal: 245,
    intensity: 'Vigorous',
    goalTags: ['endurance', 'fat-loss'],
  },
  {
    id: 'ex-5',
    name: 'Dead Bug & Side Plank Hold',
    category: 'Core',
    targetArea: 'Deep Core & Pelvic Stability',
    prescription: '3 rounds × 40 sec per side',
    durationMin: 12,
    estimatedKcal: 85,
    intensity: 'Moderate',
    goalTags: ['strength', 'mobility', 'endurance', 'fat-loss'],
  },
  {
    id: 'ex-6',
    name: '90/90 Hip & Thoracic Mobility',
    category: 'Mobility',
    targetArea: 'Hips, Lower Back & Spine',
    prescription: '2 rounds × 6 slow breaths/side',
    durationMin: 15,
    estimatedKcal: 60,
    intensity: 'Low',
    goalTags: ['mobility', 'strength', 'endurance'],
  },
];

export const INITIAL_HEALTH_REMINDERS: HealthReminderItem[] = [
  {
    id: 'hr-1',
    category: 'water',
    title: 'Morning Hydration Glass',
    time: '8:00 AM',
    cadence: 'Daily',
    note: 'Drink 300 ml water before coffee or breakfast.',
    completed: true,
  },
  {
    id: 'hr-2',
    category: 'water',
    title: 'Afternoon Water Interval',
    time: '2:30 PM',
    cadence: 'Daily',
    note: 'Refill 250 ml bottle to stay aligned with 2.5 L goal.',
    completed: false,
  },
  {
    id: 'hr-3',
    category: 'meal',
    title: 'Balanced High-Protein Lunch',
    time: '12:30 PM',
    cadence: 'Weekdays',
    note: 'Include lean protein, leafy greens, and whole grains.',
    completed: true,
  },
  {
    id: 'hr-4',
    category: 'meal',
    title: 'Evening Dinner Cutoff',
    time: '7:00 PM',
    cadence: 'Daily',
    note: 'Finish dinner 3 hours prior to sleep for calmer digestion.',
    completed: false,
  },
  {
    id: 'hr-5',
    category: 'exercise',
    title: 'Zone 2 Brisk Walk',
    time: '5:15 PM',
    cadence: 'Daily',
    note: '30-minute outdoor walk for cardiovascular recovery.',
    completed: false,
  },
];
