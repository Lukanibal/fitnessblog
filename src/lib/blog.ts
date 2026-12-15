import { marked } from 'marked';
import type { BlogPost } from '../types/blog';

marked.setOptions({
  breaks: true,
  gfm: true, // GitHub Flavored Markdown
});

const postModules = import.meta.glob('../blog/posts/*.mdx', { query: '?raw', import: 'default' });

function parseMarkdown(content: string): { metadata: Record<string, unknown>; body: string } {
  const lines = content.split('\n');
  
  if (lines[0] !== '---') return { metadata: {}, body: content };
  
  let endIdx = -1;
  for (let i = 1; i < lines.length; i++) {
    if (lines[i] === '---') {
      endIdx = i;
      break;
    }
  }
  
  if (endIdx === -1) return { metadata: {}, body: content };
  
  const metadata: Record<string, unknown> = {};
  for (let i = 1; i < endIdx; i++) {
    const [key, ...valueParts] = lines[i].split(':');
    if (key && valueParts.length) {
      metadata[key.trim()] = valueParts.join(':').trim();
    }
  }
  
  const body = lines.slice(endIdx + 1).join('\n').trim();
  
  return { metadata, body };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts: BlogPost[] = [];
  
  for (const [, getContent] of Object.entries(postModules)) {
    const content = await getContent() as string;
    const { metadata, body } = parseMarkdown(content);
    
    // Convert markdown to HTML
    const htmlContent = await marked(body);
    
    posts.push({
      title: metadata.title as string,
      date: metadata.date as string,
      content: htmlContent,
      slug: metadata.slug as string,
      tags: (metadata.tags as string).split(',').map(t => t.trim()),
      published: metadata.published === 'true',
    });
  }
  
  return posts;
}