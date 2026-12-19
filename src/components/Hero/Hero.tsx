import { useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import Icon from '../Icon';
import './Hero.css';

export default function Hero() {
  const { profile, publications } = useContent();
  const paper = publications.find(item => item.id === 'visual-reasoning');

  return (
    <section className="intro" aria-labelledby="person">
      <h1 id="person">{profile.name}</h1>
      <img className="portrait" src="/face.jpg" alt={profile.name} width="895" />
      <div className="bio">
        <p>
          I’m a master’s student in the{' '}
          <ExternalLink className="nowrap" href="https://weblab.t.u-tokyo.ac.jp/en/">
            Matsuo–Iwasawa Lab
          </ExternalLink>{' '}
          at the University of Tokyo.
        </p>
        <p>
          My research focuses on <strong>visual reasoning</strong>
          {paper && (
            <>&nbsp;<ExternalLink
              className="paper-ref"
              href={paper.links[0].url}
              title={paper.title}
              aria-label={`${paper.venue} — ${paper.title}`}
            >
              {paper.venue}
            </ExternalLink></>
          )}, with the goal of understanding how models can best utilize visual information
          throughout the reasoning process. In particular, I’m interested in what visual
          information models need, when they need it, and how they use it.
        </p>
        <p>
          I joined <ExternalLink href="https://neoai.jp/">neoAI</ExternalLink> in 2023 and
          now lead a department within its <span className="division">Applied Intelligence Division.</span>
        </p>
      </div>
      <div className="contacts">
        <a href={`mailto:${profile.email}`} title={profile.email}><Icon name="mail" />Email</a>
        <ExternalLink href={profile.scholar}><Icon name="scholar" />Google Scholar</ExternalLink>
        <ExternalLink href={profile.github} aria-label="GitHub" title="GitHub">
          <Icon name="github" /><span>GitHub</span>
        </ExternalLink>
        <ExternalLink href={profile.linkedin} className="social" aria-label="LinkedIn" title="LinkedIn">
          <Icon name="linkedin" />
        </ExternalLink>
        <ExternalLink href={profile.x} className="social" aria-label="X" title="X · @hanoi0712">
          <Icon name="x" />
        </ExternalLink>
      </div>
    </section>
  );
}
