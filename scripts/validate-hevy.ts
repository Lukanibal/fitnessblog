import type { HevySet, HevyExercise, HevyWorkout } from './hevy-types.ts';

export function isHevySet(value: unknown): value is HevySet {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    if (!('reps' in value) || !('weight_kg' in value)) {
        return false;
    }

    return (
        (value.reps === null || typeof value.reps === 'number') &&
        (value.weight_kg === null || typeof value.weight_kg === 'number')
    );
}

export function isHevyExercise(value: unknown): value is HevyExercise {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    if (!('title' in value) || !('sets' in value)) {
        return false;
    }

    if (typeof value.title !== 'string') {
        return false;
    }

    if (!Array.isArray(value.sets)) {
        return false;
    }

    if ('exercise_template_id' in value && typeof value.exercise_template_id !== 'string') {
    return false;
}

    return value.sets.every(isHevySet);
}

export function isHevyWorkout(value: unknown): value is HevyWorkout {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    if (!('start_time' in value) || !('end_time' in value) || !('exercises' in value)) {
        return false;
    }

    if (typeof value.start_time !== 'string' || typeof value.end_time !== 'string') {
        return false;
    }

    if (!Array.isArray(value.exercises)) {
        return false;
    }

    return value.exercises.every(isHevyExercise);
}