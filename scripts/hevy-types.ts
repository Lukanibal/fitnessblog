export interface HevyWorkout {
    start_time: string;
    end_time: string;
    exercises: HevyExercise[];
}

export interface HevyExercise {
    title: string;
    sets: HevySet[];
    exercise_template_id?: string;
}

export interface HevySet {
    reps: number | null;
    weight_kg: number | null;
}
