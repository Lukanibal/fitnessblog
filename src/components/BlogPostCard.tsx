import { useState } from 'react';
import type { BlogPost } from '../types/blog';

interface BlogPostProps {
  post: BlogPost;
  truncateLength?: number;
}

function BlogPostCard({ post, truncateLength = 100 }: BlogPostProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const preview = isExpanded 
    ? post.content 
    : post.content.length > truncateLength 
      ? post.content.slice(0, truncateLength) + '...' 
      : post.content;

  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.date}</p>
      
      
      <div 
        onClick={() => setIsExpanded(!isExpanded)}
        style={{ cursor: 'pointer' }}
        dangerouslySetInnerHTML={{ __html: preview }} 
      />

      <p>Tags: <i>{post.tags.join(', ')}</i></p>
    </article>
  );
}

export default BlogPostCard;