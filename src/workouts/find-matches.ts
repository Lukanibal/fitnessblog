import type { ExerciseSummary } from '../types/exercise-example';
import { normalizeExerciseName } from './normalize-name';

export function findExerciseMatches(
    name: string,
    exercises: ExerciseSummary[],
): ExerciseSummary[] {
    const words = new Set(normalizeExerciseName(name).split(' ').filter(Boolean));
    if (words.size === 0) return [];

    return exercises
        .map(exercise => {
            const candidateWords = new Set(
                normalizeExerciseName(exercise.name).split(' ').filter(Boolean)
            );
            const shared = [...words].filter(word => candidateWords.has(word)).length;
            const score = shared / Math.max(words.size, candidateWords.size);

            return { exercise, score };
        })
        .filter(result => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .map(result => result.exercise);
}