import type { ExerciseExample } from '../types/exercise-example';

export async function getExerciseExample(id: string): Promise<ExerciseExample> {
    const response = await fetch(
        `https://oss.exercisedb.dev/api/v1/exercises/${encodeURIComponent(id)}`
    );

    if (!response.ok) {
        throw new Error(`ExerciseDB request failed: ${response.status}`);
    }

    const result: unknown = await response.json();

    if (
        typeof result !== 'object' || result === null ||
        !('success' in result) || result.success !== true ||
        !('data' in result) || typeof result.data !== 'object' || result.data === null
    ) {
        throw new Error('ExerciseDB returned an unexpected response');
    }

    const data = result.data;

    if (
        !('exerciseId' in data) || data.exerciseId !== id ||
        !('name' in data) || typeof data.name !== 'string' ||
        !('gifUrl' in data) || typeof data.gifUrl !== 'string' ||
        !('instructions' in data) || !Array.isArray(data.instructions) ||
        !data.instructions.every((step: unknown) => typeof step === 'string')
    ) {
        throw new Error('ExerciseDB returned an unexpected exercise');
    }

    return {
        exerciseId: data.exerciseId,
        name: data.name,
        gifUrl: data.gifUrl,
        instructions: data.instructions,
    };
}