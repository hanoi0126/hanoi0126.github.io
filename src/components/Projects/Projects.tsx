import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Projects.css';

interface Project {
  title: {
    jp: string;
    en: string;
  };
  description: {
    jp: string;
    en: string;
  };
  techStack: string[];
  links: {
    github?: string;
    demo?: string;
    paper?: string;
    docs?: string;
  };
}

const projects: Project[] = [
  {
    title: {
      jp: 'VLM強化学習システム',
      en: 'VLM Reinforcement Learning System'
    },
    description: {
      jp: 'Vision-Language Modelに強化学習を適用し、マルチモーダル理解能力を向上させるシステムの開発。PPOアルゴリズムを用いて対話性能を最適化。',
      en: 'Development of a system that applies reinforcement learning to Vision-Language Models to improve multimodal understanding capabilities. Optimizing dialogue performance using the PPO algorithm.'
    },
    techStack: ['PyTorch', 'Transformers', 'RL', 'CUDA'],
    links: {
      github: '#',
      paper: '#'
    }
  },
  {
    title: {
      jp: '自然言語処理ライブラリ',
      en: 'NLP Library'
    },
    description: {
      jp: '日本語特化型のトークナイザーとファインチューニングツールキット。研究者向けに使いやすいAPIを提供し、実験の再現性を向上。',
      en: 'Japanese-specific tokenizer and fine-tuning toolkit. Provides researcher-friendly APIs and improves experiment reproducibility.'
    },
    techStack: ['Python', 'FastAPI', 'Docker', 'MLflow'],
    links: {
      github: '#',
      docs: '#'
    }
  },
  {
    title: {
      jp: '分散深層学習基盤',
      en: 'Distributed Deep Learning Platform'
    },
    description: {
      jp: 'Kubernetes上で動作する分散深層学習システム。GPUクラスタの効率的な活用とスケールアウトを実現。',
      en: 'Distributed deep learning system running on Kubernetes. Enables efficient utilization and scale-out of GPU clusters.'
    },
    techStack: ['Kubernetes', 'NCCL', 'Horovod', 'Prometheus'],
    links: {
      github: '#',
      demo: '#'
    }
  }
];

const Projects: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    jp: {
      title: 'プロジェクト',
      github: 'GitHubを見る',
      demo: 'デモを見る',
      paper: '論文を読む',
      docs: 'ドキュメントを見る'
    },
    en: {
      title: 'Featured Projects',
      github: 'View GitHub',
      demo: 'View Demo',
      paper: 'Read Paper',
      docs: 'View Docs'
    }
  };

  return (
    <section id="projects" className="section">
      <h2 className="section-title">{content[language].title}</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <article key={index} className="project-card fade-in">
            <h3 className="project-title">{project.title[language]}</h3>
            <p className="project-description">{project.description[language]}</p>
            <div className="tech-tags">
              {project.techStack.map((tech) => (
                <span key={tech} className="tech-tag">{tech}</span>
              ))}
            </div>
            <div className="project-links">
              {project.links.github && (
                <a href={project.links.github} className="project-link">
                  {content[language].github} →
                </a>
              )}
              {project.links.demo && (
                <a href={project.links.demo} className="project-link">
                  {content[language].demo} →
                </a>
              )}
              {project.links.paper && (
                <a href={project.links.paper} className="project-link">
                  {content[language].paper} →
                </a>
              )}
              {project.links.docs && (
                <a href={project.links.docs} className="project-link">
                  {content[language].docs} →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects; 