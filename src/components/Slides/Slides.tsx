import { Deck, useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import { Illustration } from './Illustration';
import './Slides.css';

const topics = [
  ['vision', 'Multimodal models'],
  ['language', 'Language models'],
  ['diffusion', 'Diffusion models'],
] as const;
const date = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});

function Title({ deck }: { deck: Deck }) {
  return <>{deck.title.split(' ').map((word, index) =>
    <span key={index}>{index > 0 && ' '}{word.includes('-') ? <span className="deck-term">{word}</span> : word}</span>
  )}</>;
}

function Arrow() {
  return <svg className="outward" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M4.2 15.8 15.8 4.2M5 4.2h10.8V15" />
  </svg>;
}

export default function Slides() {
  const { slides } = useContent();

  return <main className="wrap" id="slides" aria-labelledby="slides-heading">
    <h1 id="slides-heading">Slides</h1>
    {topics.map(([code, title]) => (
      <section className="topic" key={code}>
        <div className="topic-head">
          <Illustration name={code} />
          <h2>{title}</h2>
        </div>
        <ul>
          {slides.filter(deck => deck.topic === code).map(deck => (
            <li key={deck.url}>
              <ExternalLink href={deck.url} className="topic-entry">
                <span className="deck-title"><Title deck={deck} /></span>
                <time dateTime={deck.date}>{date.format(new Date(deck.date))}</time>
                <Arrow />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </main>;
}
