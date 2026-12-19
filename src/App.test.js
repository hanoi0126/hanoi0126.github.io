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
  delete global.fetch;
  delete HTMLDialogElement.prototype.showModal;
  delete HTMLDialogElement.prototype.close;
});

test('keeps Teaching on the page and only the three primary links in navigation', async () => {
  render(<App />);
  const nav = await screen.findByRole('navigation');
  const links = within(nav).getAllByRole('link');
  expect(links.map(link => link.textContent)).toEqual(['About', 'Publications', 'Blog']);
  links.forEach(link => expect(document.getElementById(link.hash.slice(1))).toBeInTheDocument());
  expect(screen.getByRole('heading', { name: 'Teaching' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Deep Generative Model' })).toBeInTheDocument();
  const blog = screen.getByRole('region', { name: 'Blog' });
  expect(within(blog).getAllByRole('link')).toHaveLength(2);
});

test('links the bio to the visual reasoning paper and credits Hiroto in each paper', async () => {
  render(<App />);
  const bio = await screen.findByRole('region', { name: 'Hiroto Osaka' });
  expect(bio).toHaveTextContent('Applied Intelligence Division');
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

test('shows a zoomable figure and the arXiv citation', async () => {
  render(<App />);
  fireEvent.click(await screen.findByRole('button', { name: /Enlarge figure for IPSJ/ }));
  const dialog = screen.getByRole('dialog');
  fireEvent.click(within(dialog).getByRole('button', { name: 'Zoom in' }));
  expect(within(dialog).getByRole('button', { name: 'Fit' })).toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
  fireEvent.click(screen.getByRole('button', { name: 'BibTeX' }));
  expect(screen.getByRole('dialog')).toHaveTextContent('eprint = {2607.12815}');
});
