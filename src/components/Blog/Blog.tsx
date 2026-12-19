import { useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import './Blog.css';

const month = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', timeZone: 'UTC' });

export default function Blog() {
  const { blog } = useContent();
  return (
    <section id="blog" className="writing" aria-labelledby="blog-heading">
      <h2 id="blog-heading">Blog</h2>
      {blog.map(post => (
        <ExternalLink key={post.url} href={post.url} className="essay" hrefLang="ja">
          <time dateTime={post.date}>{month.format(new Date(post.date))}</time>
          <span className="entry">{post.title}</span>
          <small>Zenn · Japanese</small>
        </ExternalLink>
      ))}
    </section>
  );
}
