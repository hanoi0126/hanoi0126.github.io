import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { load } from 'js-yaml';

export interface Paper {
  id: string;
  title: string;
  venue: string;
  authors: string[];
  links: { label: string; url: string }[];
}

export interface ImageDetail {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface Publication extends Paper {
  summary: string;
  figure: ImageDetail & { caption: string };
  bibtex?: string;
  code?: string;
}

export interface Deck {
  title: string;
  date: string;
  url: string;
  topic: 'vision' | 'language' | 'diffusion';
}

interface AppContent {
  profile: {
    name: string;
    email: string;
    scholar: string;
    github: string;
    x: string;
    linkedin: string;
  };
  publications: Publication[];
  domesticPapers: Paper[];
  projects?: {
    id: string;
    title: string;
    icon: string;
    summary: string;
    github: string;
    dashboard?: ImageDetail;
    article?: string;
  }[];
  slides: Deck[];
  blog: { title: string; date: string; url: string }[];
  teaching: {
    title: string;
    organization: string;
    period: string;
    role: string;
    url: string;
  }[];
}

const ContentContext = createContext<AppContent | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<AppContent | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    async function loadContent() {
      const res = await fetch('/content.yaml', { signal: controller.signal, cache: 'no-cache' });
      if (!res.ok) throw new Error(`content.yaml: HTTP ${res.status}`);
      const data = load(await res.text()) as AppContent;
      if (!data?.profile || !Array.isArray(data.publications) || !Array.isArray(data.domesticPapers)) {
        throw new Error('Invalid content.yaml');
      }
      setContent(data);
    }
    loadContent().catch(() => {
      if (!controller.signal.aborted) setFailed(true);
    });
    return () => controller.abort();
  }, []);

  if (failed) {
    return (
      <main className="wrap">
        <p role="alert">The profile could not be loaded. <a href="/">Try again</a></p>
      </main>
    );
  }
  if (!content) return null;
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const content = useContext(ContentContext);
  if (!content) throw new Error('useContent must be used within ContentProvider');
  return content;
}
