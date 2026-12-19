import { Fragment } from 'react';
import ExternalLink from '../ExternalLink';
import { Paper, useContent } from '../../contexts/ContentContext';
import './CV.css';

// Keep the public filename stable while refreshing cached downloads.
const pdfURL = '/CV_HirotoOsaka.pdf?v=584084ed';
const labURL = 'https://weblab.t.u-tokyo.ac.jp/en/';
const roles = [
  {
    start: '2025-07', from: 'Jul 2025', title: 'Director, Applied Intelligence',
    description: 'Lead an enterprise AI business unit, working across strategy, sales, and project delivery.',
  },
  {
    start: '2024-04', from: 'Apr 2024', end: '2025-06', to: 'Jun 2025', title: 'Project Manager',
    description: 'Managed a generative AI project from planning through development.',
  },
  {
    start: '2023-06', from: 'Jun 2023', end: '2024-03', to: 'Mar 2024', title: 'AI Engineer',
    description: 'Implemented new generative AI methods in joint research with industry partners.',
  },
];

function Location() {
  return (
    <span className="cv-location">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 10c0 5.5-8 12-8 12S4 15.5 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.8" />
      </svg>
      Tokyo, Japan
    </span>
  );
}

function Advisor() {
  return (
    <span className="advisor">
      Advisor: <ExternalLink href={labURL + 'member/yutaka-matsuo/'}>Prof. Yutaka Matsuo</ExternalLink>
    </span>
  );
}

function Education() {
  return (
    <section id="cv-education" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <div className="institution">
        <h3>
          <img className="cv-mark utokyo" alt="" src="/icons/utokyo.png" />
          The University of Tokyo
        </h3>
        <Location />
      </div>
      <ol className="timeline" aria-label="Degrees at the University of Tokyo">
        <li className="cv-row degree">
          <div className="cv-date"><time dateTime="2025-04">Apr 2025</time> – Present</div>
          <div className="timeline-content">
            <h4>
              <span className="degree-code">Master’s</span>{' '}
              <span>Department of Technology Management for Innovation</span>
            </h4>
            <p className="thesis">
              <span><ExternalLink href={labURL}>Matsuo–Iwasawa Lab</ExternalLink>, Graduate School of Engineering</span>
              <Advisor />
            </p>
          </div>
        </li>
        <li className="cv-row degree">
          <div className="cv-date">
            <time dateTime="2021-04">Apr 2021</time> – <time dateTime="2025-03">Mar 2025</time>
          </div>
          <div className="timeline-content">
            <h4>
              <span className="degree-code">Bachelor’s</span>{' '}
              <span>Department of Systems Innovation</span>
            </h4>
            <p>Program for Social Innovation (PSI), Faculty of Engineering</p>
            <p className="thesis">
              <span>Thesis research at the <ExternalLink href={labURL}>Matsuo–Iwasawa Lab</ExternalLink></span>
              <Advisor />
            </p>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Work() {
  return (
    <section id="cv-work" aria-labelledby="work-heading">
      <h2 id="work-heading">Work</h2>
      <div className="institution">
        <h3>
          <img className="cv-mark neoai" alt="" src="/icons/neoai.svg" />
          <ExternalLink href="https://neoai.jp/">neoAI</ExternalLink>
        </h3>
        <Location />
      </div>
      <ol className="timeline" aria-label="Positions at neoAI">
        {roles.map(role => (
          <li key={role.start} className="cv-row">
            <div className="cv-date">
              <time dateTime={role.start}>{role.from}</time> –{' '}
              {role.to ? <time dateTime={role.end}>{role.to}</time> : 'Present'}
            </div>
            <div className="timeline-content">
              <h4>{role.title}</h4>
              <p>{role.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Papers({ papers }: { papers: Paper[] }) {
  const { profile } = useContent();
  return (
    <>
      {papers.map(paper => (
        <article className="cv-row" key={paper.id}>
          <div className="cv-date">{paper.venue}</div>
          <div>
            <h4><ExternalLink href={paper.links[0].url}>{paper.title}</ExternalLink></h4>
            <p>
              {paper.authors.map((name, index) => (
                <Fragment key={name}>
                  {index > 0 && ', '}
                  {name === profile.name ? <u>{name}</u> : name}
                </Fragment>
              ))}
            </p>
          </div>
        </article>
      ))}
    </>
  );
}

export default function CV() {
  const { profile, publications, domesticPapers, teaching } = useContent();

  return (
    <main id="cv" className="wrap">
      <div className="cv-top">
        <h1 id="cv-name">{profile.name}</h1>
        <div className="actions">
          <ExternalLink href={pdfURL} className="view">View PDF</ExternalLink>
          <a href={pdfURL} className="download" download="CV_HirotoOsaka.pdf" aria-label="Download PDF">Download</a>
        </div>
      </div>
      <div className="cv-contact" id="cv-contact">
        <a href={'mailto:' + profile.email}>{profile.email}</a>
        <a className="homepage" href="https://hanoi0126.github.io/">Homepage</a>
        <ExternalLink href={profile.scholar}>Google Scholar</ExternalLink>
        <ExternalLink href={profile.github}>GitHub</ExternalLink>
        <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
      </div>
      <p className="statement" id="cv-research">
        I study <strong>visual reasoning</strong> in vision-language models. I’m interested in what
        visual information models need, when they need it, and how they use it.
      </p>
      <Education />
      <Work />
      <section id="cv-publications" aria-labelledby="cv-publications-heading">
        <h2 id="cv-publications-heading">Publications</h2>
        <h3 className="cv-label">Peer-Reviewed Publications</h3>
        <Papers papers={publications} />
        <h3 className="cv-label">Domestic Conference Papers</h3>
        <Papers papers={domesticPapers} />
      </section>
      <section id="cv-teaching" aria-labelledby="cv-teaching-heading">
        <h2 id="cv-teaching-heading">Teaching</h2>
        {teaching.map(course => (
          <div key={course.url} className="cv-row">
            <div className="cv-date">{course.period}</div>
            <div>
              <h3><ExternalLink href={course.url}>{course.title}</ExternalLink></h3>
              <p>{course.role}, {course.organization}</p>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
