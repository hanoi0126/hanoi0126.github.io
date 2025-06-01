import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './Hero.css';

type Education = {
  degree: string;
  school: string;
  lab?: string;
  period: string;
};

const Hero: React.FC = () => {
  const { language } = useLanguage();

  const content = {
    jp: {
      role: 'Master\'s Student & AI Engineer',
      affiliation: 'University of Tokyo',
      aboutTitle: 'About Me',
      aboutDescription: (
        <>
          東京大学 工学系研究科 <a href="https://weblab.t.u-tokyo.ac.jp/" target="_blank" rel="noopener noreferrer">松尾・岩澤研究室</a> に所属。
          <a href="https://neoai.jp/" target="_blank" rel="noopener noreferrer">株式会社 neoAI</a> では Solution Manager & AI Engineer として、AI 技術を活用したソリューションの提供に従事。
        </>
      ),
      interestsTitle: 'Research Interests',
      interests: [
        'マルチモーダルモデル（Multi-Modal）',
        'ビジョン言語モデル（VLMs）',
        '拡散モデル（Diffusion Models）',
      ],
      educationTitle: 'Education Background',
      education: [
        {
          degree: '工学系研究科 技術経営戦略学専攻',
          school: '東京大学大学院',
          lab: '松尾・岩澤研究室',
          period: '2025.04 - Now'
        },
        {
          degree: 'システム創成学科 知能社会システムコース',
          school: '東京大学',
          lab: '松尾・岩澤研究室',
          period: '2021.04 - 2025.03'
        }
      ] as Education[]
    },
    en: {
      role: 'Master\'s Student & AI Engineer',
      affiliation: 'University of Tokyo',
      aboutTitle: 'About Me',
      aboutDescription: (
        <>
          Member of the <a href="https://weblab.t.u-tokyo.ac.jp/en/" target="_blank" rel="noopener noreferrer">Matsuo-Iwasawa Lab</a> at the Graduate School of Engineering, The University of Tokyo. 
          At <a href="https://neoai.jp/" target="_blank" rel="noopener noreferrer">neoAI Inc.</a>, serves as Solution Manager & AI Engineer, focusing on developing and delivering AI technology-based solutions.
        </>
      ),
      interestsTitle: 'Research Interests',
      interests: [
        'Multi-Modal Models',
        'Vision-Language Models',
        'Diffusion Models',
      ],
      educationTitle: 'Education Background',
      education: [
        {
          degree: 'Graduate School of Engineering',
          school: 'University of Tokyo',
          lab: 'Matsuo-Iwasawa Lab',
          period: '2025.04 - Now'
        },
        {
          degree: 'Systems Innovation (PSI)',
          school: 'University of Tokyo',
          lab: 'Matsuo-Iwasawa Lab',
          period: '2021.04 - 2025.03'
        }
      ] as Education[]
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-left">
          <div className="profile-image">
            <img src="/face.jpg" alt="Hiroto Osaka" />
          </div>
          <h1 className="profile-name">Hiroto Osaka</h1>
          <p className="profile-role">{content[language].role}</p>
          <p className="profile-affiliation">{content[language].affiliation}</p>
          
          <div className="social-links">
            <a href="https://github.com/hanoi0126" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img src="/icons/github.svg" alt="GitHub" />
            </a>
            <a href="https://twitter.com/hanoi0712" target="_blank" rel="noopener noreferrer" aria-label="X">
              <img src="/icons/x.svg" alt="X" />
            </a>
            <a href="https://www.linkedin.com/in/hiroto-osaka-7930562b1/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src="/icons/linkedin.svg" alt="LinkedIn" />
            </a>
            <a href="https://zenn.dev/hiroto0126" target="_blank" rel="noopener noreferrer" aria-label="Zenn">
              <img src="/icons/zenn.svg" alt="Zenn" />
            </a>
          </div>
        </div>

        <div className="hero-right">
          <div className="about-section">
            <h2>{content[language].aboutTitle}</h2>
            <div className="about-description">{content[language].aboutDescription}</div>
          </div>

          <div className="info-sections">
            <div className="interests-section">
              <h3>{content[language].interestsTitle}</h3>
              <ul>
                {content[language].interests.map((interest, index) => (
                  <li key={index}>{interest}</li>
                ))}
              </ul>
            </div>

            <div className="education-section">
              <h3>{content[language].educationTitle}</h3>
              <div className="education-timeline">
                {content[language].education.map((edu, index) => (
                  <div key={index} className="education-item">
                    <div className="timeline-marker"></div>
                    <div className="education-content">
                      <p className="education-degree">{edu.degree}</p>
                      <p className="education-school">{edu.school}</p>
                      {edu.lab && <p className="education-lab">{edu.lab}</p>}
                      <p className="education-period">{edu.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 