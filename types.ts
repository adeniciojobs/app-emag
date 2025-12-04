export enum Section {
  COVER = 'COVER',
  INTRO = 'INTRO',
  ANAMNESIS = 'ANAMNESIS',
  MEASUREMENTS = 'MEASUREMENTS', // Was IMC_GOALS
  PROTOCOL = 'PROTOCOL',
  DAILY_ROUTINE = 'DAILY_ROUTINE', // New
  NUTRITION = 'NUTRITION',
  EXERCISE = 'EXERCISE',
  TRACKER = 'TRACKER',
  FINAL_REVIEW = 'FINAL_REVIEW' // New
}

export interface UserData {
  // Personal
  name: string;
  birthDate: string;
  age: string;
  sex: string;
  phone: string;
  email: string;
  startDate: string;
  
  // Anthropometric Initial
  weight: string;
  height: string;
  imc: string;
  neck: string;
  shoulders: string;
  chest: string;
  waist: string;
  abdomen: string;
  hips: string;
  thighRight: string;
  thighLeft: string;
  armRight: string;
  armLeft: string;

  // History & Health
  conditions: boolean;
  conditionsDetail: string;
  medications: boolean;
  medicationsDetail: string;
  allergyShellfish: boolean; // Contraindication
  pregnantBreastfeeding: boolean; // Medical advice
  thyroid: boolean;
  thyroidType: string; // hypo, hyper, other
  diabetes: boolean;
  diabetesType: string; // 1, 2
  cardioIssues: boolean;
  cardioDetail: string;
  gastroIssues: boolean;
  gastroDetail: string;

  // Weight History
  idealWeight: string;
  weightToLose: string;
  triedLosingBefore: boolean;
  triedLosingFrequency: string;
  triedLosingMethod: string;
  usedSupplements: boolean;
  usedSupplementsDetail: string;
  usedSupplementsResult: string;
  reboundEffect: boolean;
  reboundFrequency: string;

  // Lifestyle
  dietQuality: string; // Muito saudável -> Nada saudável
  mealsPerDay: string;
  fastFoodFreq: string;
  sweetsFreq: string;
  sodaFreq: string;
  waterIntake: string;
  alcoholFreq: string;
  snacking: string;

  // Activity
  activityLevel: string; // Sedentary, etc.
  activityFreq: string;
  activityType: string; // Walking, Gym, etc.
  timeAvailable: string;
  physicalLimitations: boolean;
  physicalLimitationsDetail: string;

  // Emotional
  anxietyEating: string;
  stressLevel: string;
  sleepQuality: string;
  motivationLevel: string; // 1-10
  mainMotivation: string; // Health, Aesthetics, etc.

  // Expectations
  monthGoal: string;
  committed: string; // Totally, flexible, doubt

  // Commitment Checklist
  commitPrepMeals: boolean;
  commitExercise: boolean;
  commitSecaps: boolean;
  commitTable: boolean;
  
  signature: string;
  signatureDate: string;
}

export interface MeasurementEntry {
  weight: string;
  neck: string;
  shoulders: string;
  chest: string;
  waist: string;
  abdomen: string;
  hips: string;
  thighRight: string;
  thighLeft: string;
  armRight: string;
  armLeft: string;
}

export interface MeasurementsData {
  start: MeasurementEntry;
  week2: MeasurementEntry;
  week4: MeasurementEntry;
}

export interface WeeklyEvaluation {
  initialWeight: string;
  finalWeight: string;
  difference: string;
  daysSecaps: string; // /7
  daysExercise: string; // /7
  avgHydration: string; // L/dia
  feeling: string;
}

export interface WeeklyData {
  [key: string]: { // e.g., w1_d0
    secaps: boolean;
    water: boolean[];
    exercise: boolean;
    meals: boolean;
    weight?: string;
  };
}

export interface DailyRoutineData {
  [key: string]: boolean; // key format: d{dayIndex}_{type}_{subindex?}
}

export interface FinalReviewData {
  challenges: string;
  handledChallenges: string;
  doDifferently: string;
  achievedGoal: string; // yes, no
  nextCycleAdjustments: string;
  qualitative: {
    energy: string;
    esteem: string;
    sleep: string;
    appetite: string;
    wellbeing: string;
  };
  achievements: {
    routine: boolean;
    diet: boolean;
    water: boolean;
    sleep: boolean;
    energy: boolean;
    clothes: boolean;
    compliments: boolean;
    stronger: boolean;
    lessSugar: boolean;
    posture: boolean;
  };
}