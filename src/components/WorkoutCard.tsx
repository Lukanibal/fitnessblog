import type { Workout } from '../types/workout';
import ExerciseDialog from './ExerciseDialog';

interface WorkoutCardProps {
    workout: Workout;
}

function WorkoutCard({ workout}: WorkoutCardProps) {
    const formatDate = (date: string) => new Date(date).toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles',
    dateStyle: 'medium',
    timeStyle: 'short',
});

return (
    <article>
        <p>{formatDate(workout.startTime)} – {formatDate(workout.endTime)}</p>
        {workout.exercises.map((exercise, index) => {
            

            return (
                <div key={index}>
                    <h3>{exercise.name}</h3>
                    <ExerciseDialog exerciseName={exercise.name} />
                    <ul>
                        {exercise.sets.map((set, setIndex) => (
                            <li key={setIndex}>
                                {set.reps === null ? 'Reps not recorded' : `${set.reps} reps`}
                                {' — '}
                                {set.weight === null ? 'Weight not recorded' : `${set.weight} lbs`}
                            </li>
                        ))}
                    </ul>
                </div>
            );
        })}
    </article>
);
}

export default WorkoutCard;