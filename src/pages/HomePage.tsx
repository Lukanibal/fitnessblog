import '../styles/blog.css';
import {useEffect, useState} from 'react';
import {getBlogPosts} from '../lib/blog';
import type {BlogPost} from '../types/blog';
import BlogPostCard from '../components/BlogPostCard';
import Footer from '../components/Footer';
import WorkoutCard from '../components/WorkoutCard';
import type { Workout} from '../types/workout';

function HomePage()
{
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [isLight, setIsLight] = useState<boolean>(false);
    const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [workoutError, setWorkoutError] = useState('');

    useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/workouts.json`)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json();
        })
        .then(data => {
            if (!Array.isArray(data)) throw new Error('Expected an array');
            setWorkouts(data);
        })
        .catch(error => {
            console.error('Could not load workouts:', error);
            setWorkoutError('Could not load workouts.');
        });
    }, []);

    useEffect(() => {
        getBlogPosts().then((allPosts: BlogPost[]) => {
            setPosts(allPosts);
            setLoading(false);
        });
    }, []);

     const allTags = Array.from(new Set(posts.flatMap(post => post.tags)));
     const filteredPosts = selectedTags.length === 0 
    ? posts 
    : posts.filter(post => 
        selectedTags.some(tag => post.tags.includes(tag))
      );

      const sortedPosts = [...filteredPosts].sort((a, b) => {
        const difference = Date.parse(a.date) - Date.parse(b.date);
        return sortOrder === 'oldest' ? difference : -difference;
      });

    const toggleTag = (tag: string) => {
        setSelectedTags(prev => 
        prev.includes(tag) 
            ? prev.filter(t => t !== tag)
            : [...prev, tag]
        );
    };

    if (loading) 
    {
        return <div>Stretching...</div>;
    }

    return (
        <div className="blog-page" data-theme={isLight ? 'light' : 'dark'}>
            <button onClick={() => setIsLight(previous => !previous)}>
                Switch to {isLight ? 'dark' : 'light'} mode?
            </button>
            <h1>Get Shreddy With Me</h1>
            <h2>Howdy, y'all! My name is Lucas, I've been a type 1 diabetic since 1998! I recently decided to get in shape for my mental and physical health!</h2><br/>
            <h2>Below is my journey to become SHREDDED, I hope!</h2><br/>

            <details>
                <summary>Recent workouts</summary>
                {workoutError && <p>{workoutError}</p>}
                <div className="workout-list" role="region" aria-label="Recent Workouts" tabIndex={0}>
                {workouts.map((workout, index) => (
                    <WorkoutCard key={index} workout={workout} />
                ))}
                </div>
            </details>

            <label>
                Sort posts:{' '}
                <select
                    value={sortOrder}
                    onChange={event => setSortOrder(
                        event.target.value === 'oldest' ? 'oldest' : 'newest'
                    )}
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                </select>
            </label>

            <h3>Filter by Tags:</h3>
            {allTags.map(tag => (
                <button 
                    key={tag} 
                    onClick={() => toggleTag(tag)}
                    style={{ 
                        marginRight: '0.5rem', 
                        backgroundColor: selectedTags.includes(tag) ? 'var(--blue)' : 'var(--light)', 
                        color: 'var(--text)',
                        border: 'none', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    {tag}
                </button>
            ))}
            {sortedPosts.map(post =>(
                <BlogPostCard key = {post.slug} post = {post} />
            ))}

            <Footer email="lukan@lukan.dev" />
        </div>
        
    );
}

export default HomePage;

