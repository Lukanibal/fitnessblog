import { useRef, useState } from 'react';
import { getExerciseCatalogPage } from '../workouts/get-exercise-catalog';
import type { CatalogExercise } from '../workouts/get-exercise-catalog';
import { findExerciseMatches } from '../workouts/find-matches';
import WorkoutExample from './WorkoutExample';

interface ExerciseDialogProps {
    exerciseName: string;
}

function ExerciseDialog({ exerciseName }: ExerciseDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const requestVersion = useRef(0);
    const loadedCursors = useRef(new Set<string>());

    const [catalog, setCatalog] = useState<CatalogExercise[]>([]);
    const [nextCursor, setNextCursor] = useState<string | null>(null);
    const [hasLoaded, setHasLoaded] = useState(false);
    const [query, setQuery] = useState(exerciseName);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function loadPage(cursor?: string) {
        if (cursor && loadedCursors.current.has(cursor)) {
            setError('ExerciseDB repeated a page cursor.');
            return;
        }

        const version = ++requestVersion.current;
        setLoading(true);
        setError('');

        try {
            const page = await getExerciseCatalogPage(cursor);
            if (version !== requestVersion.current) return;

            if (cursor) loadedCursors.current.add(cursor);
            setCatalog(previous => cursor
                ? [...previous, ...page.exercises]
                : page.exercises
            );
            setNextCursor(page.nextCursor);
            setHasLoaded(true);
        } catch (error) {
            if (version !== requestVersion.current) return;
            console.error('ExerciseDB error:', error);
            setError(error instanceof Error ? error.message : 'Could not load exercises.');
        } finally {
            if (version === requestVersion.current) setLoading(false);
        }
    }

    function openDialog() {
        dialogRef.current?.showModal();
        setQuery(exerciseName);
        setSelectedId(null);
        setError('');
        if (!hasLoaded) void loadPage();
    }

    const matches = findExerciseMatches(query, catalog).slice(0, 20);
    const selected = catalog.find(exercise => exercise.exerciseId === selectedId);

    return (
        <>
            <button type="button" onClick={openDialog}>Find demonstration</button>

            <dialog
                ref={dialogRef}
                className="exercise-dialog"
                aria-label="Exercise demonstration"
                onClose={() => {
                    if (!dialogRef.current?.open) {
                        requestVersion.current++;
                        setLoading(false);
                    }
                }}
            >
                {loading && <p>Loading...</p>}
                {error && <p role="alert">{error}</p>}

                {selected ? (
                    <>
                        <WorkoutExample example={selected} />
                        <button type="button" onClick={() => setSelectedId(null)}>
                            Back to suggestions
                        </button>
                    </>
                ) : (
                    <>
                        <p>Matches come from loaded pages only. Check the movement and equipment.</p>
                        <label>
                            Search:
                            <input value={query} onChange={event => setQuery(event.target.value)} />
                        </label>
                        <ul>
                            {matches.map(match => (
                                <li key={match.exerciseId}>
                                    <button type="button" onClick={() => setSelectedId(match.exerciseId)}>
                                        {match.name} — {match.equipments.join(', ')}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        {hasLoaded && matches.length === 0 && <p>No matches in loaded pages.</p>}
                        {!loading && nextCursor && (
                            <button type="button" onClick={() => void loadPage(nextCursor)}>
                                Load more
                            </button>
                        )}
                        {!loading && !hasLoaded && error && (
                            <button type="button" onClick={() => void loadPage()}>
                                Try again
                            </button>
                        )}
                    </>
                )}

                <form method="dialog">
                    <button type="submit">Close</button>
                </form>
            </dialog>
        </>
    );
}

export default ExerciseDialog;