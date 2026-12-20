import { Fragment, ReactNode, useState } from 'react';
import { Paper, Publication, useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import Icon from '../Icon';
import DetailDialog, { Detail } from '../DetailDialog';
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
  const [dialog, setDialog] = useState<Detail>();

  return (
    <section className="research" id="publications" aria-labelledby="publications-heading">
      <h2 id="publications-heading">Publications</h2>
      <section id="peer-reviewed" aria-labelledby="peer-reviewed-heading">
        <h3 id="peer-reviewed-heading">Peer-Reviewed Publications</h3>
        {publications.map(paper => (
          <article key={paper.id} className="paper">
            <PaperDetails paper={paper}>
              {paper.bibtex && (
                <button
                  aria-haspopup="dialog"
                  onClick={() => paper.bibtex && setDialog({
                    title: `BibTeX · ${paper.venue}`,
                    bibtex: paper.bibtex,
                  })}
                >
                  BibTeX
                </button>
              )}
              {paper.code && <ExternalLink href={paper.code}>Code</ExternalLink>}
            </PaperDetails>
            <button
              className="plate"
              title="Enlarge figure"
              aria-label={`Enlarge figure for ${paper.venue}`}
              aria-haspopup="dialog"
              onClick={() => setDialog({
                title: `${paper.venue} · ${paper.figure.caption}`,
                image: paper.figure,
              })}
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
      {dialog && <DetailDialog {...dialog} onClose={() => setDialog(undefined)} />}
    </section>
  );
}
