interface Workout {
    startTime: string;
    endTime: string;
    exercises: Exercise[];
}

interface WorkoutSet {
    reps: number | null;
    weight: number | null;
}

interface Exercise {
    name: string;
    sets: WorkoutSet[];
    hevyExerciseId?: string;
}

export type { Workout, WorkoutSet, Exercise};