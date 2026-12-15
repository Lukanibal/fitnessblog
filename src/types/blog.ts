

 interface BlogPost 
{
    title: string;
    content: string;
    date: string;
    tags: string[];
    published: boolean;
    slug: string;
}

export type { BlogPost };