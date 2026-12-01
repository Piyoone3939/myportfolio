import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Define the content directory
const postsDirectory = path.join(process.cwd(), 'src/content/blog');

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  tags: string[];
  coverImage?: string;
  draft?: boolean;
  // 本番の下書き：一覧に「一時非公開」として出すが、記事ページは開けない
  locked?: boolean;
}

// draft: true の記事の本文は、ローカルの開発サーバー（next dev）でだけ読める。
// 本番では記事ページを404にし、一覧に出すとき（includeDrafts）は本文を渡さない。
const showDrafts = process.env.NODE_ENV === 'development';

export function getSortedPostsData({ includeDrafts = false }: { includeDrafts?: boolean } = {}): BlogPost[] {
  // Get file names under /posts
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  
  const fileNames = fs.readdirSync(postsDirectory);
  const allPostsData = fileNames.map((fileName) => {
    // Remove ".md" from file name to get id
    const id = fileName.replace(/\.md$/, '');

    // Read markdown file as string
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');

    // Use gray-matter to parse the post metadata section
    const matterResult = matter(fileContents);

    // Combine the data with the id
    return {
      id,
      content: matterResult.content, // We might need this for search or preview, but usually not for list
       // Using type assertion for frontmatter data
      ...(matterResult.data as { date: string; title: string, excerpt: string, tags: string[], coverImage?: string, draft?: boolean }),
    } as BlogPost;
  })
    .filter((post) => showDrafts || includeDrafts || !post.draft)
    .map((post) =>
      post.draft && !showDrafts ? { ...post, content: '', locked: true } : post
    );

  // Sort posts by date
  return allPostsData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getPostData(id: string): BlogPost | undefined {
  const fullPath = path.join(postsDirectory, `${id}.md`);
  
  if (!fs.existsSync(fullPath)) {
    return undefined;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');

  // Use gray-matter to parse the post metadata section
  const matterResult = matter(fileContents);

  if (matterResult.data.draft && !showDrafts) {
    return undefined;
  }

  // Combine the data with the id
  return {
    id,
    content: matterResult.content,
    ...(matterResult.data as { date: string; title: string, excerpt: string, tags: string[], coverImage?: string, draft?: boolean }),
  } as BlogPost;
}
