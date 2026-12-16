interface Workout {
    startTime: string;
    endTime: string;
    exercises: Exercise[];
}

interface WorkoutSet {
    reps: number;
    weight: number;
}

interface Exercise {
    name: string;
    sets: WorkoutSet[];
}

export type { Workout, WorkoutSet, Exercise};