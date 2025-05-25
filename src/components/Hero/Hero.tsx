import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Hero.css';

const Hero: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    jp: {
      subtitle: 'AI研究者 & MLエンジニア',
      description: '東京大学 工学系研究科にて Vision-Language Model と強化学習の研究に従事。AIの可能性を追求し、実世界の課題解決に貢献することを目指しています。',
      projectsButton: 'プロジェクトを見る',
      contactButton: 'お問い合わせ'
    },
    en: {
      subtitle: 'AI Researcher & ML Engineer',
      description: 'Engaged in research on Vision-Language Models and Reinforcement Learning at the University of Tokyo Graduate School of Engineering. Pursuing the potential of AI and aiming to contribute to solving real-world challenges.',
      projectsButton: 'View Projects',
      contactButton: 'Contact'
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-image">
          <img src="/face.jpg" alt="Hiroto Osaka" />
        </div>
        <h1>Hiroto Osaka</h1>
        <p className="hero-subtitle">{content[language].subtitle}</p>
        <p className="hero-description">{content[language].description}</p>
        <div className="cta-buttons">
          <a href="#projects" className="btn btn-primary">
            {content[language].projectsButton}
          </a>
          <a href="#contact" className="btn btn-secondary">
            {content[language].contactButton}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero; 