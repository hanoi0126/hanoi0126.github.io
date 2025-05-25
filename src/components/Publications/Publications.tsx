import React, { useState } from 'react';
import './Publications.css';
import { useLanguage } from '../../contexts/LanguageContext';

type PublicationType = 'international' | 'domestic' | 'journal';
type Language = 'jp' | 'en';

interface Publication {
  id: string;
  type: PublicationType;
  title: Record<Language, string>;
  authors: string[];
  conference: Record<Language, string>;
  year: string;
  keywords: Record<Language, string[]>;
  isNew?: boolean;
}

const publications: Publication[] = [
  {
    id: '1',
    type: 'domestic',
    title: {
      jp: 'パーソナライズ画像生成における参照画像の複製効果の定量的評価と改善',
      en: 'Quantitative Evaluation and Improvement of Reference Image Duplication Effects in Personalized Image Generation'
    },
    authors: ['大坂 洋豊', '鈴木 雅大', '松尾 豊'],
    conference: {
      jp: '2025年度人工知能学会全国大会',
      en: 'Annual Conference of the Japanese Society for Artificial Intelligence (JSAI) 2025'
    },
    year: '2025',
    keywords: {
      jp: ['拡散モデル', 'パーソナライズ画像生成'],
      en: ['Diffusion Models', 'Personalized Image Generation']
    },
    isNew: true
  }
];

const Publications: React.FC = () => {
  const [category, setCategory] = useState<'all' | PublicationType>('all');
  const { language } = useLanguage();

  const filteredPublications = category === 'all'
    ? publications
    : publications.filter(pub => pub.type === category);

  const getCategoryTag = (type: PublicationType) => {
    const tags = {
      international: 'international-tag',
      domestic: 'domestic-tag',
      journal: 'journal-tag'
    };
    return tags[type];
  };

  const getCategoryText = (type: PublicationType): string => {
    const texts: Record<PublicationType, Record<Language, string>> = {
      international: {
        jp: '国際会議',
        en: 'International'
      },
      domestic: {
        jp: '国内会議',
        en: 'Domestic'
      },
      journal: {
        jp: 'ジャーナル',
        en: 'Journal'
      }
    };
    return texts[type][language];
  };

  return (
    <section id="publications" className="section">
      <h2 className="section-title">{language === 'jp' ? '研究業績' : 'Publications'}</h2>
      
      <div className="publication-categories">
        <button 
          className={`category-btn ${category === 'all' ? 'active' : ''}`}
          onClick={() => setCategory('all')}
        >
          {language === 'jp' ? '全ての業績' : 'All Publications'}
        </button>
        <button 
          className={`category-btn ${category === 'international' ? 'active' : ''}`}
          onClick={() => setCategory('international')}
        >
          {getCategoryText('international')}
        </button>
        <button 
          className={`category-btn ${category === 'domestic' ? 'active' : ''}`}
          onClick={() => setCategory('domestic')}
        >
          {getCategoryText('domestic')}
        </button>
        <button 
          className={`category-btn ${category === 'journal' ? 'active' : ''}`}
          onClick={() => setCategory('journal')}
        >
          {getCategoryText('journal')}
        </button>
      </div>

      <div className="publications-grid">
        {filteredPublications.map((pub) => (
          <article key={pub.id} className="publication-card fade-in" data-type={pub.type}>
            <div className="publication-content">
              <div className="publication-header">
                <div className={`publication-type-tag ${getCategoryTag(pub.type)}`}>
                  {getCategoryText(pub.type)}
                </div>
                {pub.isNew && <span className="new-badge">{language === 'jp' ? '新着' : 'New'}</span>}
              </div>
              <h3 className="publication-title">{pub.title[language]}</h3>
              <p className="publication-authors">
                {pub.authors.map((author, index) => (
                  <span key={index} className={author.includes('大坂 洋豊') ? 'author-highlight' : ''}>
                    {author}
                    {index < pub.authors.length - 1 ? '、' : ''}
                  </span>
                ))}
              </p>
              <p className="publication-conference">{pub.conference[language]}</p>
              <div className="publication-meta">
                <div className="publication-year">{pub.year}</div>
                <div className="publication-keywords">
                  {pub.keywords[language].map((keyword: string) => (
                    <span key={keyword} className="keyword-tag">{keyword}</span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Publications; 