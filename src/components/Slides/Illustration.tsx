import { ReactNode } from 'react';
import { ParticleEye } from './ParticleEye';

const each = (n: number, draw: (i: number) => ReactNode) => Array.from({length:n},(_,i)=>draw(i));
const random = (n: number) => {
  const a=Math.sin(n*2.1497+3.13)*49257.891;
  return a-Math.floor(a);
};
const tau=2*Math.PI;
const jade = ['#1b8585','#105661','#d97352'];

// Batch the particles by color and size to keep the SVG small.
type Dot = [number, number, number, number];
function dots(count:number, colors:string[], point:(i:number)=>Dot) {
  const marks:Record<string,string[]>={};
  for(let i=0;i<count;i++){
    const [x,y,ink,size]=point(i);
    const id=ink+'-'+size;
    (marks[id] ||= []).push('M'+x.toFixed(2)+' '+y.toFixed(2)+'h.01');
  }
  return Object.entries(marks).map(([key,paths])=>{
    const [ink,size]=key.split('-').map(Number);
    return <path key={key} d={paths.join('')} strokeLinecap="round" stroke={colors[ink]}
      strokeWidth={[1.2,1.95,2.65,3.3][size]} opacity={[.47,.68,.85,.99][size]}/>;
  });
}

const ink='#253871', lilac='#898ad1', blue='#525eac', rust='#dc7051';
const shades=[ink,blue,lilac,rust];
const {sin,PI}=Math;

function Sentence(){
  return <>
    {each(7,i=>{
      const y=29+i*18.8;
      return <g key={i}>
        {each(7,j=>{
          const x=23+j*37+random(i*56+j)*6;
          return <rect key={j} x={x} y={y-5} width={14+random(i*7+j)*19} height="9" rx="1.8"
            fill={i===2&&j===3?rust:i%3?ink:blue} opacity={.96-j*.094}/>;
        })}
        {dots(252,shades,n=>{
          const t=random(i*361+n);
          const px=226+t*246;
          const py=y+(i-3)*(-13*t)+39*sin(t*PI*1.8)*t;
          return [px,py+(random(n*38+6)-.5)*(9+t*38),n%31===0?3:n%3,Math.floor(random(n*4)*3.8)];
        })}
      </g>;
    })}
  </>;
}

function Drift() {
  return <>{dots(2300,jade,i=>{
    const x=random(i*17)*484-2,t=x/480,a=tau*(t*1.6)+Math.PI*(i%2);
    const r=random(i*98+1)-.5;
    return [x,84+Math.sin(a)*41+r*(16+125*(1-t)**2)+10*Math.cos(a*3),
        i%33===0?2:i%2,Math.floor(.3+random(i*12+6)*2.3+t*.4)];
  })}</>;
}

const art = {
  vision: { color: '#e4edfb', Drawing: ParticleEye },
  language: { color: '#eaeafd', Drawing: Sentence },
  diffusion: { color: '#dfefee', Drawing: Drift },
};

export function Illustration({name}: {name: keyof typeof art}) {
  const { color, Drawing } = art[name];
  return <svg className="deck-art" viewBox="0 0 480 170" aria-hidden="true" focusable="false">
    <path d="M0 0h480v170H0z" fill={color}/>
    <Drawing />
  </svg>;
}
