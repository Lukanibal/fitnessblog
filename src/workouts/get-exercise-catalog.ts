import type { ExerciseExample, ExerciseSummary } from '../types/exercise-example';
import { isExerciseSummary } from './is-exercise-summary';

export type CatalogExercise = ExerciseSummary & ExerciseExample;

interface CatalogPage {
    exercises: CatalogExercise[];
    nextCursor: string | null;
}

function isCatalogExercise(value: unknown): value is CatalogExercise {
    return (
        isExerciseSummary(value) &&
        'gifUrl' in value && typeof value.gifUrl === 'string' &&
        'instructions' in value && Array.isArray(value.instructions) &&
        value.instructions.every((step: unknown) => typeof step === 'string')
    );
}

async function fetchPage(cursor?: string): Promise<CatalogPage> {
    const url = new URL('https://oss.exercisedb.dev/api/v1/exercises');
    url.searchParams.set('limit', '25');
    if (cursor) url.searchParams.set('after', cursor);

    const response = await fetch(url);
    if (response.status === 429) {
        throw new Error('ExerciseDB rate limit reached. Please try again later.');
    }
    if (!response.ok) {
        throw new Error(`ExerciseDB request failed: ${response.status}`);
    }

    const result: unknown = await response.json();

    if (
        typeof result !== 'object' || result === null ||
        !('success' in result) || result.success !== true ||
        !('data' in result) || !Array.isArray(result.data) ||
        !result.data.every(isCatalogExercise) ||
        !('meta' in result) || typeof result.meta !== 'object' || result.meta === null ||
        !('hasNextPage' in result.meta) ||
        typeof result.meta.hasNextPage !== 'boolean'
    ) {
        throw new Error('ExerciseDB returned an unexpected page');
    }

    let nextCursor: string | null = null;

    if (result.meta.hasNextPage) {
        if (
            !('nextCursor' in result.meta) ||
            typeof result.meta.nextCursor !== 'string' ||
            !result.meta.nextCursor ||
            result.meta.nextCursor === cursor
        ) {
            throw new Error('ExerciseDB returned an invalid cursor');
        }
        nextCursor = result.meta.nextCursor;
    }

    return { exercises: result.data, nextCursor };
}

const cachedPages = new Map<string, Promise<CatalogPage>>();

export function getExerciseCatalogPage(cursor?: string): Promise<CatalogPage> {
    const key = cursor ?? '';
    const cached = cachedPages.get(key);
    if (cached) return cached;

    const request = fetchPage(cursor).catch(error => {
        cachedPages.delete(key);
        throw error;
    });

    cachedPages.set(key, request);
    return request;
}