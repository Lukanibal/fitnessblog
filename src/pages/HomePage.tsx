import '../styles/blog.css';
import {useEffect, useState} from 'react';
import {getBlogPosts} from '../lib/blog';
import type {BlogPost} from '../types/blog';
import BlogPostCard from '../components/BlogPostCard';
import Footer from '../components/Footer';

function HomePage()
{
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
      const [selectedTags, setSelectedTags] = useState<string[]>([]);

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
        <div>
            <h1>Get Shreddy With Me</h1>
            {allTags.map(tag => (
                <button 
                    key={tag} 
                    onClick={() => toggleTag(tag)}
                    style={{ 
                        marginRight: '0.5rem', 
                        backgroundColor: selectedTags.includes(tag) ? '#0ea5e9' : '#1e293b', 
                        color: '#e2e8f0', 
                        border: 'none', 
                        padding: '0.5rem 1rem', 
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    {tag}
                </button>
            ))}
            {filteredPosts.map(post =>(
                <BlogPostCard key = {post.slug} post = {post} />
            ))}
            <Footer email="lukan@lukan.dev" />
        </div>
        
    );
}

export default HomePage;

