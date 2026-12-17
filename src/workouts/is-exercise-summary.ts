import type { ExerciseSummary } from '../types/exercise-example.ts';

export function isExerciseSummary(value: unknown): value is ExerciseSummary {
    if (typeof value !== 'object' || value === null) return false;

    return (
        'exerciseId' in value && typeof value.exerciseId === 'string' &&
        'name' in value && typeof value.name === 'string' &&
        'equipments' in value && Array.isArray(value.equipments) &&
        value.equipments.every((item: unknown) => typeof item === 'string')
    );
}