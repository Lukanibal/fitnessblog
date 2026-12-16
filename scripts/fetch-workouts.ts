const apiKey = process.env.HEVY_API_KEY;

if (!apiKey) {
    throw new Error('HEVY_API_KEY is not defined!!!');
}

const workoutsResponse = await fetch('https://api.hevyapp.com/v1/workouts?page=1&pageSize=5', {
    headers: { 'api-key': apiKey },
});

if(!workoutsResponse.ok) {
    throw new Error(`That's Hevy dude, the request failed!: ${workoutsResponse.status}`);
}

const data: unknown = await workoutsResponse.json();

if (
    typeof data !== 'object' ||
    data === null ||
    !('workouts' in data) ||
    !Array.isArray(data.workouts)
) {
    throw new Error('Hevy returned an unexpected response');
}

console.log(`Received ${data.workouts.length} workouts on this page.`);