import { useEffect, useState } from 'react';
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

useEffect(() => {
  function openPostAnchor()
  {
    if(window.location.hash === `#${encodeURIComponent(post.slug)}`)
    {
      setIsExpanded(true);
      document.getElementById(post.slug)?.scrollIntoView();
    }
  }

  openPostAnchor();
  window.addEventListener('hashchange', openPostAnchor);

  return () => window.removeEventListener('hashchange', openPostAnchor);
}, [post.slug]);
  return (
    <article id={post.slug}>
      <h2>
      <a href={`#${encodeURIComponent(post.slug)}`}
      onClick={() => setIsExpanded(true)}>{post.title}</a>
      </h2>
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