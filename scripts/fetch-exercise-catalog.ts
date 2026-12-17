import { mkdir, writeFile } from 'node:fs/promises';
import type { ExerciseSummary } from '../src/types/exercise-example.ts';
import { isExerciseSummary } from '../src/workouts/is-exercise-summary.ts';

const exercises: ExerciseSummary[] = [];
const seenCursors = new Set<string>();
let cursor: string | undefined;

while (true) {
    const url = new URL('https://oss.exercisedb.dev/api/v1/exercises');
    url.searchParams.set('limit', '25');
    if (cursor) url.searchParams.set('after', cursor);

    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`ExerciseDB request failed: ${response.status}`);
    }

    const page: unknown = await response.json();

    if (
        typeof page !== 'object' || page === null ||
        !('data' in page) || !Array.isArray(page.data) ||
        !page.data.every(isExerciseSummary) ||
        !('meta' in page) || typeof page.meta !== 'object' || page.meta === null ||
        !('hasNextPage' in page.meta) || typeof page.meta.hasNextPage !== 'boolean'
    ) {
        throw new Error('ExerciseDB returned an unexpected catalogue page');
    }

    exercises.push(...page.data.map(exercise => ({
        exerciseId: exercise.exerciseId,
        name: exercise.name,
        equipments: exercise.equipments,
    })));

    if (!page.meta.hasNextPage) break;

    if (
        !('nextCursor' in page.meta) ||
        typeof page.meta.nextCursor !== 'string' ||
        !page.meta.nextCursor ||
        seenCursors.has(page.meta.nextCursor)
    ) {
        throw new Error('ExerciseDB returned an invalid cursor');
    }

    cursor = page.meta.nextCursor;
    seenCursors.add(cursor);
    await new Promise(resolve => setTimeout(resolve, 1000));
}

await mkdir('public/data', { recursive: true });
await writeFile('public/data/exercise-catalog.json', JSON.stringify(exercises));
console.log(`Downloaded ${exercises.length} exercise summaries.`);