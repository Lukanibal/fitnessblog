import type { Workout } from '../types/workout';

export const workout: Workout = {
    startTime: '2024-06-15T08:00:00-07:00',
    endTime: '2024-06-15T09:00:00-07:00',
    exercises: [
        {
            name: 'Bench Press',
            sets: [
                { reps: 10, weight: 100 },
                { reps: 8, weight: 110 }
            ]
        }
    ]
};