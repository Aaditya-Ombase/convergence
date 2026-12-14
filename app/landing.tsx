'use client';
import Link from 'next/link';
import {useEffect, useState} from 'react';
import {ArrowUpRight, Minus, Plus} from 'lucide-react';
import {paths} from './site-data';

// Each starter course in the Convergence catalog has three lessons and one project.
const total = paths.length;
const lessonsPerPath = 3;

function Count({value}:{value:number}) {
  const [count,setCount] = useState(value);
  useEffect(()=>{
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){setCount(value);return}
    let frame:number;
    const start = performance.now();
    function tick(now:number) {
      const t = Math.min(1,Math.max(0,(now-start)/850));
      setCount(Math.round(value*(1-(1-t)**3)));
      if(t<1) frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[value]);
  return <span aria-hidden="true">{count}</span>
}

export default function Home(){
  const [n,setN]=useState(total);
  const lessons=n*lessonsPerPath;
  return <section className="landing-intro">
    <h1><img src="/convergence-word.svg" width="1030" height="94" alt="Convergence"/></h1>
    <p>Find a subject you love. In three short lessons, turn it into a project you can show someone.</p>
    <div className="landing-links">
      <Link href="/programs/">Explore paths <ArrowUpRight size={18}/></Link>
      <Link href="/mentorship/">Mentorship <ArrowUpRight size={18}/></Link>
    </div>
    <section className="plan" aria-label="Learning plan calculator">
      <div className="plan-top">
        <h2>Plan your learning</h2>
        <div className="stepper">
          <button aria-label="Remove a path" disabled={n===1} onClick={()=>setN(n-1)}><Minus size={17}/></button>
          <span>{n} {n===1?'path':'paths'}</span>
          <button aria-label="Add a path" disabled={n===total} onClick={()=>setN(n+1)}><Plus size={17}/></button>
        </div>
      </div>
      <output className="plan-sr">{n} learning {n===1?'path':'paths'}, {lessons} lessons, {n} {n===1?'project':'projects'}</output>
      <div className="visuals" aria-hidden="true">
        <div className="lesson-plot">
          <div className="metric"><Count value={lessons}/> lessons</div>
          <div className="bars">{paths.map((path,i)=>
            <div key={path.name} style={{height:(i+1)*100/total+'%'}}>
              <i style={{animationDelay:i*65+'ms',opacity:i<n?1:0.09}}/>
              <small>{(i+1)*lessonsPerPath}</small><b>{i+1}</b>
            </div>
          )}</div>
          <div className="plot-caption">Total lessons by number of paths</div>
        </div>
        <div className="project-plot">
          <div className="metric"><Count value={n}/> {n===1?'project':'projects'}</div>
          <svg viewBox="0 0 120 120">
            {paths.map((path,i)=><circle key={path.name} cx="60" cy="60" r="48" pathLength="360" fill="none" strokeWidth="20" strokeDasharray="56 304" transform={'rotate('+(i*60-88)+' 60 60)'} style={{animationDelay:i*85+'ms',stroke:i<n?'#ed6039':'#e3dece'}}/>)}
            <text x="60" y="66" textAnchor="middle">{n}/{total}</text>
          </svg>
          <div className="plot-caption">One project per path</div>
        </div>
      </div>
    </section>
  </section>
}
