import { useState } from 'react';
import { useContent } from '../../contexts/ContentContext';
import DetailDialog, { Detail } from '../DetailDialog';
import ExternalLink from '../ExternalLink';
import Icon from '../Icon';
import './Projects.css';

export default function Projects() {
  const { projects } = useContent();
  const [dialog, setDialog] = useState<Detail>();

  if (!projects?.length) return null;

  return (
    <section id="projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading">Projects</h2>
      {projects.map(({ id, title, github, icon, summary, dashboard, article }) => (
        <article key={id} id={id} className="project">
          <h3>
            <ExternalLink href={github}>
              <img src={icon} width="36" height="36" alt="" loading="lazy" />
              {title}
            </ExternalLink>
          </h3>
          <p>{summary}</p>
          <div className="links">
            <ExternalLink href={github}><Icon name="github" />GitHub</ExternalLink>
            {dashboard && (
              <button aria-haspopup="dialog" onClick={() => setDialog({ title, image: dashboard })}>
                <Icon name="expand" />Dashboard
              </button>
            )}
            {article && (
              <ExternalLink href={article} hrefLang="ja" title="How I built it · Zenn (Japanese)">
                <Icon name="book" />How I built it <span>(JA)</span>
              </ExternalLink>
            )}
          </div>
        </article>
      ))}
      {dialog && <DetailDialog {...dialog} onClose={() => setDialog(undefined)} />}
    </section>
  );
}
