import { ReactNode } from 'react';

const paper = '#e4edfb', blue = '#2862a8', navy = '#153963', red = '#dc6743';
const repeat = (n: number, draw: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => draw(i));
const noise = (i: number) => {
  const x = Math.sin(i * 24.37 + 3.16) * 18341.32;
  return x - Math.floor(x);
};

export function ParticleEye() {
  return <>
    <path d="M93 85 Q240 -27 387 85 Q240 185 93 85Z" fill="#f3f9ff" />
    {/* The field contracts into the two edges of the eye. */}
    {[-1, 1].map(side => (
      <g key={side} transform={`translate(240 85) scale(${side} 1)`}>
        {repeat(214, i => {
          const n = i + side * 311;
          const t = noise(n);
          const x = 135 + 110 * t;
          const y = (noise(n + 501) + noise(n + 304) - 1) * (22 + 100 * t);
          return <circle key={i} cx={x} cy={y} r={.85 + 1.55 * noise(n + 20)}
            fill={i % 21 === 0 ? red : i % 3 === 0 ? navy : blue}
            opacity={.17 + (.8 - .53 * t) * noise(n + 601)} />;
        })}
      </g>
    ))}
    {[-1, 1].map(side => (
      <g key={side}>
        {repeat(248, i => {
          const n = i + 252 * side;
          const t = 2 * noise(n) - 1;
          const spread = (noise(n + 791) - .27) * (i % 4 === 0 ? 37 : 13);
          return <circle key={i} cx={240 + t * 146}
            cy={85 + side * ((side < 0 ? 56 : 50) * (1 - t * t) + spread)}
            r={.8 + noise(n + 210) * 1.35} opacity={.25 + noise(n + 130) * .68}
            fill={i % 39 === 0 ? red : i % 2 ? navy : blue}/>;
        })}
        <path d={`M93 85 Q240 ${side < 0 ? -27 : 185} 387 85`} fill="none"
          stroke={navy} strokeWidth={side < 0 ? 1.9 : 1.05} opacity=".85"/>
      </g>
    ))}
    <g transform="translate(245 82)">
      <circle r="49" fill="#bed5ee" stroke={navy} strokeWidth="1.7"/>
      {repeat(144, i => {
        const r = 24 + noise(i) * 19;
        return <g key={i} transform={`rotate(${2.5 * i})`}>
          <path d={`M0 19L1.3 ${r} 0 48`} fill="none" stroke={i % 3 ? blue : navy}
            strokeWidth={.55 + noise(i + 120) * 1.2} opacity={.24 + noise(i + 78) * .67}/>
          <circle cy={r} r={.6 + noise(i + 67) * 1.2} fill={i % 21 === 0 ? red : navy}/>
        </g>;
      })}
      <circle r="44" fill="none" stroke={blue} strokeWidth="2.2" strokeDasharray="1 3"/>
      <circle r="24" fill={navy} stroke={paper} strokeWidth="1.2"/>
      <circle cx="-12" cy="-13" r="7.6" fill="white"/>
      <circle cx="-3" cy="-5" r="2.8" fill="white"/>
      <circle cx="19" cy="17" r="5.8" fill={red} stroke={paper} strokeWidth="2"/>
    </g>
  </>;
}
