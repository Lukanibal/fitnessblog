import type { ExerciseExample } from '../types/exercise-example.ts';

interface WorkoutExampleProps {
    example: ExerciseExample;
}

function WorkoutExample({ example }: WorkoutExampleProps) {
    return (
        <section>
            <h3>{example.name}</h3>
            <img src={example.gifUrl} alt={`Demonstration of ${example.name}`} />
            <ol>
                {example.instructions.map((instruction, index) => (
                    <li key={index}>{instruction}</li>
                ))}
            </ol>

            <p>Exercise data by <a href="https://ascendapi.com">AscendAPI</a></p>
        </section>
    );
}

export default WorkoutExample;
