import { Fragment, ReactNode, useState } from 'react';
import { Paper, Publication, useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import Icon from '../Icon';
import PaperDialog from './PaperDialog';
import './Publications.css';

function PaperDetails({ paper, children }: { paper: Paper | Publication; children?: ReactNode }) {
  const { profile } = useContent();

  return (
    <div className="paper-body">
      <h4><ExternalLink href={paper.links[0].url}>{paper.title}</ExternalLink></h4>
      <p className="authors">
        {paper.authors.map((name, index) => (
          <Fragment key={name}>
            {index > 0 && ', '}
            {name === profile.name ? <strong>{name}</strong> : <span>{name}</span>}
          </Fragment>
        ))}
      </p>
      {'summary' in paper && <p className="summary">{paper.summary}</p>}
      <div className="links">
        <span className="venue">{paper.venue}</span>
        {paper.links.map(link => (
          <ExternalLink key={link.url} href={link.url}>
            {['PDF', 'Journal', 'Paper'].includes(link.label) && <Icon name="pdf" />}
            {link.label}
          </ExternalLink>
        ))}
        {children}
      </div>
    </div>
  );
}

export default function Publications() {
  const { publications, domesticPapers } = useContent();
  const [dialog, setDialog] = useState<{ paper: Publication; mode: 'figure' | 'citation' }>();

  return (
    <section className="research" id="publications" aria-labelledby="publications-heading">
      <h2 id="publications-heading">Publications</h2>
      <section id="peer-reviewed" aria-labelledby="peer-reviewed-heading">
        <h3 id="peer-reviewed-heading">Peer-Reviewed Publications</h3>
        {publications.map(paper => (
          <article key={paper.id} className="paper">
            <PaperDetails paper={paper}>
              {paper.bibtex && (
                <button aria-haspopup="dialog" onClick={() => setDialog({ paper, mode: 'citation' })}>
                  BibTeX
                </button>
              )}
            </PaperDetails>
            <button
              className="plate"
              title="Enlarge figure"
              aria-label={`Enlarge figure for ${paper.venue}`}
              aria-haspopup="dialog"
              onClick={() => setDialog({ paper, mode: 'figure' })}
            >
              <img
                src={paper.figure.src}
                alt={paper.figure.alt}
                width={paper.figure.width}
                height={paper.figure.height}
                loading="lazy"
              />
              <span className="zoom-icon"><Icon name="expand" /></span>
            </button>
          </article>
        ))}
      </section>
      <section id="domestic" aria-labelledby="domestic-heading">
        <h3 id="domestic-heading">Domestic Conference Papers</h3>
        {domesticPapers.map(paper => (
          <article key={paper.id}>
            <PaperDetails paper={paper} />
          </article>
        ))}
      </section>
      {dialog && <PaperDialog {...dialog} onClose={() => setDialog(undefined)} />}
    </section>
  );
}
