import { useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import './Teaching.css';

export default function Teaching() {
  const { teaching } = useContent();
  return (
    <section id="teaching" className="teaching" aria-labelledby="teaching-heading">
      <h2 id="teaching-heading">Teaching</h2>
      {teaching.map(course => (
        <div key={course.url} className="class-line">
          <time>{course.period}</time>
          <div>
            <ExternalLink href={course.url}>{course.title}</ExternalLink>
            <span>{course.role}, {course.organization}</span>
          </div>
        </div>
      ))}
    </section>
  );
}
