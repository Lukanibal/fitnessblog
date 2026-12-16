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

console.log('Connected to Hevy!');