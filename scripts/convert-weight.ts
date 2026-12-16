export function toPounds(weightKg: number | null): number | null {
    if (weightKg === null) {
        return null;
    }

    return Math.round(weightKg * 2.20462 * 10) / 10;
}