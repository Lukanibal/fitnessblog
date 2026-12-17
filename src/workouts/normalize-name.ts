export function normalizeExerciseName(name: string): string {
    const words = name.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
    return words.sort().join(' ');
}