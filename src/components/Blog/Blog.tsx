import React, { useEffect, useState } from 'react';
import './Blog.css';

interface ZennArticle {
  id: number;
  title: string;
  slug: string;
  liked_count: number;
  bookmarked_count: number;
  emoji: string;
  path: string;
  publication: {
    name: string;
    display_name: string;
  };
}

interface BlogPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  icon: string;
  tags: string[];
  url: string;
  stats: {
    likes: number;
    bookmarks: number;
  };
}

const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    category: 'tech',
    title: 'LLM x Slack x Notion で論文インプットを効率化し、社内ナレッジ蓄積もできるようにした話',
    excerpt: 'AWS LambdaとSlack API、Notion APIを組み合わせて、論文の要約と知識共有を自動化するシステムを構築。社内の情報共有とナレッジ蓄積を効率化した実践事例を紹介。',
    date: '2025.03.22',
    icon: '🤖',
    tags: ['AWS', 'Slackbot', 'LLM', 'OpenAI API'],
    url: 'https://zenn.dev/neoai/articles/768b65f5655171',
    stats: {
      likes: 0,
      bookmarks: 0
    }
  }
];

const Blog: React.FC = () => {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>(INITIAL_BLOG_POSTS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchZennStats = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('https://zenn.dev/api/articles?username=hiroto0126&order=latest');
        const data = await response.json();
        
        if (data.articles && data.articles.length > 0) {
          const updatedPosts = INITIAL_BLOG_POSTS.map(post => {
            const urlSlug = post.url.split('/').pop();
            const zennArticle = data.articles.find((article: ZennArticle) => 
              article.slug === urlSlug
            );
            
            if (zennArticle) {
              return {
                ...post,
                stats: {
                  likes: zennArticle.liked_count,
                  bookmarks: zennArticle.bookmarked_count
                }
              };
            }
            return post;
          });
          
          setBlogPosts(updatedPosts);
        }
      } catch (error) {
        console.error('Failed to fetch Zenn stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchZennStats();
  }, []);

  return (
    <section id="blog" className="section">
      <h2 className="section-title">Blog</h2>
      <div className="blog-grid">
        {blogPosts.map((post) => (
          <div key={post.id} className="blog-card">
            <div className="blog-image">
              <div className="blog-icon">{post.icon}</div>
              <div className="blog-date">{post.date}</div>
            </div>
            <div className="blog-content">
              <div className="blog-category-tag tech-tag">
                {post.category}
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-title-link"
              >
                <h3 className="blog-title">{post.title}</h3>
              </a>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <div className="blog-tags">
                  {post.tags.map((tag, index) => (
                    <span key={index} className="blog-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="blog-stats">
                  <span className="blog-likes">❤️ {isLoading ? '...' : post.stats.likes}</span>
                  <span className="blog-bookmarks">🔖 {isLoading ? '...' : post.stats.bookmarks}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog; 