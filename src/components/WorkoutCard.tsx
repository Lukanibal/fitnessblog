import type { Workout } from '../types/workout';

interface WorkoutCardProps {
    workout: Workout;
}

function WorkoutCard({ workout}: WorkoutCardProps) {
return (
    <article>
        <p>{workout.startTime} - {workout.endTime}</p>
        {workout.exercises.map((exercise, index) => (
            <div key={index}>
                <h3>{exercise.name}</h3>
                <ul>
                    {exercise.sets.map((set, setIndex) => (
                        <li key={setIndex}>{set.reps} reps @ {set.weight} lbs</li>
                    ))}
                </ul>
            </div>
        ))}
    </article>
);
}

export default WorkoutCard;