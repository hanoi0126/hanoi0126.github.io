import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './About.css';

interface TimelineItem {
  period: string;
  icon: string;
  title: {
    jp: string;
    en: string;
  };
  description: {
    jp: string;
    en: string;
  };
  isCurrent?: boolean;
}

const timelineItems: TimelineItem[] = [
  {
    period: '2018 - 2021',
    icon: '🏫',
    title: {
      jp: '仙台第二高等学校',
      en: 'Sendai Daini High School'
    },
    description: {
      jp: '理数科にて数学・物理・化学を重点的に学習。プログラミングと数学の基礎を築く。',
      en: 'Intensive study of mathematics, physics, and chemistry in the science course. Built foundations in programming and mathematics.'
    }
  },
  {
    period: '2021 - 2025',
    icon: '🎓',
    title: {
      jp: '東京大学 工学部システム創成学科',
      en: 'University of Tokyo, Faculty of Engineering, Department of Systems Innovation'
    },
    description: {
      jp: 'システム工学、機械学習、データサイエンスの基礎を学習。研究室配属で深層学習の研究を開始。',
      en: 'Studied foundations of systems engineering, machine learning, and data science. Started deep learning research through laboratory assignment.'
    }
  },
  {
    period: '2025 - Present',
    icon: '🔬',
    title: {
      jp: '東京大学大学院 工学系研究科技術経営戦略学専攻',
      en: 'University of Tokyo Graduate School, Department of Management of Technology'
    },
    description: {
      jp: 'Vision-Language ModelとReinforcement Learningの研究に従事。産学連携プロジェクトにも参画。',
      en: 'Engaged in research on Vision-Language Models and Reinforcement Learning. Also participating in industry-academia collaboration projects.'
    },
    isCurrent: true
  }
];

const About: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    jp: {
      title: 'プロフィール',
      description1: '東京大学 工学系研究科 技術経営戦略専攻に所属し、Vision-Language ModelとReinforcement Learningの研究に取り組んでいます。特に、マルチモーダルAIシステムの性能向上と実用化に向けた研究を行っています。',
      description2: 'プログラミングとAI技術への情熱を持ち、理論的研究と実装の両面からアプローチしています。GitHubでのオープンソース活動や技術コミュニティへの貢献も積極的に行っています。',
      timelineTitle: '学歴・経歴'
    },
    en: {
      title: 'About Me',
      description1: 'I belong to the Department of Management of Technology, Graduate School of Engineering, University of Tokyo, and am engaged in research on Vision-Language Models and Reinforcement Learning. In particular, I am conducting research on improving the performance and practical application of multimodal AI systems.',
      description2: 'With a passion for programming and AI technology, I approach from both theoretical research and implementation perspectives. I am also actively engaged in open source activities on GitHub and contributing to the tech community.',
      timelineTitle: 'Education & Experience'
    }
  };

  return (
    <section id="about" className="section">
      <h2 className="section-title">{content[language].title}</h2>
      <div className="about-content">
        <div className="about-image">
          <img src="/face.jpg" alt="Profile" className="profile-image" />
        </div>
        <div className="about-text">
          <p>{content[language].description1}</p>
          <p>{content[language].description2}</p>
        </div>
      </div>

      <div className="timeline-section">
        <h3 className="timeline-title">{content[language].timelineTitle}</h3>
        <div className="timeline-container">
          <div className="timeline-line"></div>
          {timelineItems.map((item, index) => (
            <div key={index} className="timeline-item">
              <div className={`timeline-marker ${item.isCurrent ? 'current' : ''}`}>
                <div className="timeline-icon">{item.icon}</div>
              </div>
              <div className="timeline-content">
                <div className="timeline-period">{item.period}</div>
                <h4 className="timeline-title-item">{item.title[language]}</h4>
                <p className="timeline-description">{item.description[language]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About; 