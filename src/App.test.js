import { createHash } from 'crypto';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';

const content = readFileSync(join(__dirname, '../public/content.yaml'), 'utf8');

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, text: async () => content });
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.dispatchEvent(new Event('close')); };
});

afterEach(() => {
  window.history.replaceState(null, '', '/');
  delete global.fetch;
  delete HTMLDialogElement.prototype.showModal;
  delete HTMLDialogElement.prototype.close;
});

test('keeps Teaching on the homepage and links to the CV in the navigation', async () => {
  render(<App />);
  const nav = await screen.findByRole('navigation');
  const links = within(nav).getAllByRole('link');
  expect(links.map(link => link.textContent)).toEqual(['About', 'Publications', 'Blog', 'Slides', 'CV']);
  expect(links[4]).toHaveAttribute('href', '#cv');
  links.slice(0, 3).forEach(link => expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument());
  expect(links[3]).toHaveAttribute('href', '#slides');
  expect(screen.queryByRole('heading', { name: 'Slides' })).not.toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Teaching' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Deep Generative Model' })).toBeInTheDocument();
  const blog = screen.getByRole('region', { name: 'Blog' });
  expect(within(blog).getAllByRole('link')).toHaveLength(2);
});

test('links the bio to the visual reasoning paper and credits Hiroto in each paper', async () => {
  render(<App />);
  const bio = await screen.findByRole('region', { name: 'Hiroto Osaka' });
  expect(bio).toHaveTextContent('Applied Intelligence Division');
  expect(screen.getAllByRole('link', { name: 'LinkedIn' })).toHaveLength(1);
  expect(within(bio).getByRole('link', { name: 'LinkedIn' }))
    .toHaveAttribute('href', 'https://www.linkedin.com/in/hiroto-osaka-7930562b1/');
  expect(bio).not.toHaveTextContent('IPSJ');
  const citation = within(bio).getByRole('link', { name: /ICLR 2027/ });
  expect(citation).toHaveAttribute('href', 'https://arxiv.org/abs/2607.12815');
  const papers = within(screen.getByRole('region', { name: 'Publications' })).getAllByRole('article');
  expect(papers).toHaveLength(4);
  papers.forEach(paper => expect(within(paper).getByText('Hiroto Osaka').tagName).toBe('STRONG'));
  expect(screen.getByText('IPSJ 2026')).toBeInTheDocument();
});

test('groups peer-reviewed publications and domestic conference papers under Publications', async () => {
  render(<App />);
  const section = await screen.findByRole('region', { name: 'Publications' });
  const headings = within(section).getAllByRole('heading', { level: 3 });
  expect(headings.map(h => h.textContent)).toEqual([
    'Peer-Reviewed Publications',
    'Domestic Conference Papers',
  ]);

  const peer = within(section).getByRole('region', { name: 'Peer-Reviewed Publications' });
  expect(within(peer).getAllByRole('article')).toHaveLength(2);
  expect(within(peer).queryByText(/JSAI/)).not.toBeInTheDocument();

  const domestic = within(section).getByRole('region', { name: 'Domestic Conference Papers' });
  const papers = within(domestic).getAllByRole('article');
  expect(papers).toHaveLength(2);
  ['2026', '2025'].forEach((year, i) => {
    const paper = within(papers[i]);
    expect(paper.getByText('JSAI ' + year)).toBeInTheDocument();
    expect(paper.getByRole('link', { name: 'Paper' }).href).toContain('pjsai.JSAI' + year);
    expect(paper.getByRole('link', { name: 'Program' }).href).toContain('/jsai' + year + '/');
  });
});

test('lists both projects between Publications and Blog with their GitHub and article links', async () => {
  render(<App />);
  const projects = await screen.findByRole('region', { name: 'Projects' });
  expect(screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent)).toEqual([
    'Publications', 'Projects', 'Blog', 'Teaching',
  ]);
  const items = within(projects).getAllByRole('article');
  expect(items).toHaveLength(2);
  ['multi-cc-usage', 'Research Time Tracker'].forEach((title, index) => {
    const project = within(items[index]);
    const repo = 'https://github.com/hanoi0126/' + ['multi-cc-usage', 'research-time-tracker'][index];
    expect(project.getByRole('link', { name: title })).toHaveAttribute('href', repo);
    expect(project.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', repo);
  });
  expect(within(items[1]).getByRole('link', { name: /How I built it/ }))
    .toHaveAttribute('href', 'https://zenn.dev/hiroto0126/articles/f19adaf776aa16');
});

test('loads the zoomable dashboard only after opening its dialog', async () => {
  render(<App />);
  const button = await screen.findByRole('button', { name: 'Dashboard' });
  expect(screen.queryByAltText(/Daily Claude Code usage/)).not.toBeInTheDocument();
  fireEvent.click(button);
  const dialog = screen.getByRole('dialog', { name: 'multi-cc-usage' });
  expect(within(dialog).getByRole('img')).toHaveAttribute('src', '/projects/multi-cc-usage-dashboard.png');
  fireEvent.click(within(dialog).getByRole('button', { name: 'Zoom in' }));
  expect(within(dialog).getByRole('button', { name: 'Fit' })).toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('shows the correct resource links in order for each peer-reviewed paper', async () => {
  render(<App />);
  const section = await screen.findByRole('region', { name: 'Peer-Reviewed Publications' });
  const [iclr, ipsj] = within(section).getAllByRole('article');
  const paper = within(iclr);
  const actions = paper.getAllByText(/^(arXiv|PDF|BibTeX|Code)$/);
  expect(actions.map(item => item.textContent)).toEqual(['arXiv', 'BibTeX', 'Code']);
  expect(paper.getByRole('link', { name: 'arXiv' }))
    .toHaveAttribute('href', 'https://arxiv.org/abs/2607.12815');
  expect(paper.getByRole('link', { name: 'Code' }))
    .toHaveAttribute('href', 'https://github.com/hanoi0126/vlm-image-dependence');
  const journal = within(ipsj);
  const journalActions = journal.getAllByText(/^(Journal|BibTeX|Code)$/);
  expect(journalActions.map(item => item.textContent)).toEqual(['Journal', 'BibTeX', 'Code']);
  expect(journal.getByRole('link', { name: 'Code' }))
    .toHaveAttribute('href', 'https://github.com/hanoi0126/reference-image-replication');
});

test('shows a zoomable figure and the arXiv citation', async () => {
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: /Enlarge figure for IPSJ/ }));
  const dialog = screen.getByRole('dialog');
  fireEvent.click(within(dialog).getByRole('button', { name: 'Zoom in' }));
  expect(within(dialog).getByRole('button', { name: 'Fit' })).toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
  const citations = screen.getAllByRole('button', { name: 'BibTeX' });
  expect(citations).toHaveLength(2);
  fireEvent.click(citations[0]);
  expect(screen.getByRole('dialog')).toHaveTextContent('eprint = {2607.12815}');
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  fireEvent.click(citations[1]);
  expect(screen.getByRole('dialog', { name: 'BibTeX · IPSJ 2026' }))
    .toHaveTextContent('doi = {10.20729/0002006761}');
});

test('opens the CV directly and returns to the homepage via the hash', async () => {
  window.history.replaceState(null, '', '/#cv');
  render(<App />);
  const nav = await screen.findByRole('navigation');
  expect(within(nav).getByRole('link', { name: 'CV' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent))
    .toEqual(['Education', 'Work', 'Publications', 'Teaching']);
  const education = within(screen.getByRole('region', { name: 'Education' }));
  const degrees = within(education.getByRole('list', { name: 'Degrees at the University of Tokyo' }));
  expect(degrees.getAllByRole('listitem').map(item => within(item).getByRole('heading').textContent))
    .toEqual(['Master’s Department of Technology Management for Innovation', 'Bachelor’s Department of Systems Innovation']);
  expect(degrees.getAllByRole('link', { name: 'Prof. Yutaka Matsuo' })).toHaveLength(2);
  const work = within(screen.getByRole('region', { name: 'Work' }));
  expect(work.getAllByRole('heading', { level: 4 }).map(h => h.textContent))
    .toEqual(['Director, Applied Intelligence', 'Project Manager', 'AI Engineer']);
  const roles = work.getAllByRole('listitem');
  expect(roles[0]).toHaveTextContent('working across strategy, sales, and project delivery');
  expect(roles[1]).toHaveTextContent('Managed a generative AI project from planning through development');
  expect(roles[2]).toHaveTextContent('Implemented new generative AI methods in joint research');
  expect(screen.getAllByRole('article')).toHaveLength(4);
  expect(screen.getByText('2024–Present')).toBeInTheDocument();
  const pdf = readFileSync(join(__dirname, '../public/CV_HirotoOsaka.pdf'));
  const version = createHash('sha256').update(pdf).digest('hex').slice(0, 8);
  const pdfURL = `/CV_HirotoOsaka.pdf?v=${version}`;
  expect(screen.getByRole('link', { name: 'View PDF' })).toHaveAttribute('href', pdfURL);
  const download = screen.getByRole('link', { name: 'Download PDF' });
  expect(download).toHaveAttribute('download', 'CV_HirotoOsaka.pdf');
  expect(download).toHaveAttribute('href', pdfURL);

  window.history.replaceState(null, '', '/#publications');
  fireEvent(window, new HashChangeEvent('hashchange'));
  expect(await screen.findByRole('region', { name: 'Projects' })).toBeInTheDocument();
  expect(screen.queryByRole('region', { name: 'Education' })).not.toBeInTheDocument();
});

test('opens Slides separately and returns to the homepage', async () => {
  window.history.replaceState(null, '', '/#slides');
  render(<App />);
  const main = await screen.findByRole('main');
  expect(within(main).getByRole('heading', { level: 1 })).toHaveTextContent('Slides');
  expect(screen.queryByRole('heading', { name: 'Projects' })).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Slides' })).toHaveAttribute('aria-current', 'page');
  expect(within(main).getAllByRole('heading', { level: 2 }).map(h => h.textContent))
    .toEqual(['Multimodal models', 'Language models', 'Diffusion models']);
  expect(main).not.toHaveTextContent(/\d+ slides|Deep Learning Reading Group/i);
  expect([...main.querySelectorAll('section')].map(topic => topic.querySelectorAll('time').length))
    .toEqual([4, 2, 2]);
  const decks = main.querySelectorAll('a[href^="https://www.docswell.com/"]');
  expect(new Set(Array.from(decks, link => link.href)).size).toBe(8);
  window.history.replaceState(null, '', '/#home');
  fireEvent(window, new HashChangeEvent('hashchange'));
  expect(await screen.findByRole('region', { name: 'Projects' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Slides' })).not.toBeInTheDocument();
});
