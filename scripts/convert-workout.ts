import type { HevySet, HevyExercise, HevyWorkout } from './hevy-types.ts';
import type { WorkoutSet, Exercise, Workout } from '../src/types/workout.ts';
import { toPounds } from './convert-weight.ts';

export function convertSet(set: HevySet): WorkoutSet {
    return {
        reps: set.reps,
        weight: toPounds(set.weight_kg),
    };
}

export function convertExercise(exercise: HevyExercise): Exercise {
    return {
        name: exercise.title,
        sets: exercise.sets.map(convertSet),
        hevyExerciseId: exercise.exercise_template_id,
    };
}

export function convertWorkout(workout: HevyWorkout): Workout {
    return {
        startTime: workout.start_time,
        endTime: workout.end_time,
        exercises: workout.exercises.map(convertExercise),
    };
}