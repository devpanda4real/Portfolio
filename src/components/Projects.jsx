import React, { useState, useEffect } from 'react';
import { Layers, ArrowUpRight, GitBranch, Package, Globe, Search, MapPin, CalendarCheck, Star } from 'lucide-react';
import { projectsData } from '../data/projects.js';
import { fetchPublicRepos } from '../services/github.js';
import { GITHUB_CONFIG } from '../config/github.config.js';

export default function Projects({ onOpenLuxoraModal }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [githubTelemetry, setGithubTelemetry] = useState({});

  useEffect(() => {
    // Optionally fetch live telemetry (stars, latest pushed dates) for projects linked to GitHub
    async function loadTelemetry() {
      try {
        const repos = await fetchPublicRepos(GITHUB_CONFIG.username, false);
        const map = {};
        for (const repo of repos) {
          map[repo.name.toLowerCase()] = repo;
        }
        setGithubTelemetry(map);
      } catch {
        // Silently fallback to static data if offline
      }
    }
    loadTelemetry();
  }, []);

  const filters = [['all','All'],['cloud-web','Cloud & Web'],['algorithms','Algorithms'],['concept','Concepts & Mobile']];
  const matches = (id) => projectsData.filter(p => id === 'all' || id === p.category);
  return (
    <section id="projects" className="relative max-w-7xl mx-auto px-6 py-20 border-t border-white/5 reveal">
      <div className="flex items-center gap-2 font-mono text-xs text-cyan-400 uppercase tracking-wider"><Layers size={16}/>03 — Projects</div>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3">Selected projects</h2>
      <div className="flex flex-wrap gap-2 my-7">
        {filters.map(([id,label]) => <button key={id} aria-pressed={activeFilter===id} onClick={()=>setActiveFilter(id)}
          className={'rounded-full px-4 py-2 text-sm border '+(activeFilter===id?'bg-cyan-400/10 border-cyan-400/50 text-cyan-300':'text-slate-300 border-white/10 hover:border-cyan-500')}>
          {label} ({matches(id).length})
        </button>)}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {matches(activeFilter).map(p => (
          <article key={p.id} className="flex flex-col rounded-3xl border border-white/10 bg-slate-900/60 overflow-hidden">
            <div className="p-5 sm:p-7">
              <div className="flex justify-between gap-3 items-center text-xs font-mono text-slate-300">
                {p.categoryLabel}
                <span className="text-emerald-300">{p.id==='detail-me'?'Concept design':p.status}</span>
              </div>
              <h3 className="mt-3 font-bold text-2xl text-white">{p.title}</h3>
              <p className="text-sm text-cyan-300 mt-1">{p.role}</p>
            </div>
            <div className="mx-4 sm:mx-6 rounded-2xl bg-slate-950/70 border border-white/10 p-4 flex flex-col justify-center min-h-[180px]"
              style={{backgroundImage:'radial-gradient(#94a3b81c 1px, transparent 1px)',backgroundSize:'15px 15px'}}>
              <Visual project={p}/>
            </div>
            <div className="p-5 sm:p-7 flex flex-col flex-1">
              <p className="text-sm text-slate-200 leading-6">{stories[p.id]}</p>
              <div className="flex flex-wrap gap-2 mt-5 mb-6">{p.tags.map(tag=><span key={tag} className="text-xs text-slate-300 bg-white/5 px-2 py-1 rounded">{tag}</span>)}</div>
              <div className="mt-auto flex flex-wrap gap-5 items-center text-sm text-cyan-300 font-semibold">
                {p.id==='luxora' && <button className="hover:underline" onClick={onOpenLuxoraModal}>View requirements & team</button>}
                {p.liveUrl && p.id==='luxora' && <a className="inline-flex items-center gap-1" href={p.liveUrl} target="_blank" rel="noopener noreferrer">Visit Luxora <ArrowUpRight size={16}/></a>}
                {p.githubUrl && <><a className="inline-flex items-center gap-1" href={p.githubUrl} target="_blank" rel="noopener noreferrer">View repository <ArrowUpRight size={16}/></a>
                  {githubTelemetry.portfolio && <span className="inline-flex items-center gap-1"><Star size={14}/>{githubTelemetry.portfolio.stars}</span>}
                  <a href="#interactive-hub">Try the terminal ↓</a></>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const stories = {
  luxora: 'For our SLTC team project, I wrote the business requirements for a home concierge service and mapped how a chatbot would guide homeowners through a request. Gemini integration is planned.',
  portfolio: 'I built a simulated PowerShell and macOS terminal in React. The portfolio reads public GitHub data, caches it for the session and falls back to local project details when GitHub is unavailable.',
  'smart-city': 'I modeled intersections and roads in Java. Breadth-first search finds the fewest connections. Dijkstra’s algorithm uses road costs to find the fastest trip when those costs represent travel time.',
  'detail-me': 'I designed a mobile booking flow that matches customers with nearby technicians. I specified the screens, API requests and booking states. The mobile app is still a concept.'
};

function Visual({project:p}) {
  const [step,setStep] = useState(0);
  const caption = 'text-xs font-mono uppercase tracking-wider text-slate-400';
  if(p.id==='smart-city') return <RouteDemo/>;
  if(p.id==='luxora') return <>
    <div className={caption}>Business requirements document</div>
    <div className="grid grid-cols-3 gap-2 my-4">
      {[[p.metrics.frCount,'Functional'],[p.metrics.nfrCount,'Non-functional'],[p.metrics.brCount,'Rules']].map(([n,label],i)=>
        <div key={label}><strong className="text-cyan-300 text-3xl">{n}</strong><div className="text-xs text-slate-300">{label}</div>
          <div className="mt-2 h-1 bg-white/10 rounded"><div className="h-full bg-cyan-400 rounded" style={{width:n/p.metrics.frCount*100+'%'}}/></div></div>)}
    </div>
    <p className="text-xs text-slate-300">Example flow · Subscription check → Request → Provider match</p>
  </>;
  const dispatch=p.id==='detail-me';
  const steps=dispatch?[
    [CalendarCheck,'Request','A customer chooses a service and shares the job location.'],
    [Search,'Match','The dispatch service checks which nearby technicians are available.'],
    [MapPin,'Assign','A technician accepts the job and the customer sees the assignment.']
  ]:[
    [GitBranch,'Push','A commit on the deployment branch triggers GitHub Actions.'],
    [Package,'Build','GitHub Actions builds the React site with Vite.'],
    [Globe,'Publish','GitHub Pages serves the compiled HTML, CSS and JavaScript.']
  ];
  return <>
    <div className={caption}>{dispatch?'Proposed booking flow':'Deployment workflow'}</div>
    <div className="flex items-center justify-between gap-1 my-4">
      {steps.map(([Icon,label],i)=><React.Fragment key={label}>
        {i>0 && <span aria-hidden="true" className="text-slate-500">→</span>}
        <button aria-pressed={step===i} onClick={()=>setStep(i)} className={'flex flex-col sm:flex-row gap-2 items-center justify-center flex-1 py-2 rounded-lg text-xs border '+(step===i?'text-cyan-300 bg-cyan-400/10 border-cyan-400/40':'text-slate-300 border-white/10 hover:border-white/40')}><Icon size={17}/>{label}</button>
      </React.Fragment>)}
    </div>
    <p aria-live="polite" className="text-sm text-slate-200 min-h-10">{steps[step][2]}</p>
  </>;
}

function RouteDemo(){
  const [fast,setFast]=useState(true);
  return <>
    <div className="flex flex-wrap gap-2 items-center justify-between">
      <span className="text-xs font-mono uppercase text-slate-400">Example routes</span>
      <div className="flex gap-1">{['Dijkstra','BFS'].map((name,i)=><button key={name} aria-pressed={fast===(i===0)} onClick={()=>setFast(i===0)} className={'rounded px-3 py-2 text-xs '+(fast===(i===0)?'bg-cyan-400/15 text-cyan-300':'text-slate-300 bg-white/5')}>{name}</button>)}</div>
    </div>
    <svg className="w-full h-24" viewBox="0 0 320 96" aria-label="A to D via B and C takes 6 minutes. Direct takes 9 minutes." role="img">
      <path d="M24 70 L112 22 H208 L296 70" stroke={fast?'#22d3ee':'#475569'} fill="none" strokeWidth="3"/>
      <path d="M24 70 H296" stroke={fast?'#475569':'#22d3ee'} strokeWidth="3"/>
      {[[24,70,'A'],[112,22,'B'],[208,22,'C'],[296,70,'D']].map(([x,y,t])=><g key={t}><circle cx={x} cy={y} r="13" fill="#0f172a" stroke="#94a3b8"/><text x={x} y={y+4} textAnchor="middle" fill="white" fontSize="12">{t}</text></g>)}
      <g fill="#cbd5e1" fontSize="12" textAnchor="middle"><text x="58" y="35">2</text><text x="160" y="14">2</text><text x="262" y="35">2</text><text x="160" y="87">9</text></g>
    </svg>
    <div aria-live="polite" className="text-sm text-cyan-300">{fast?'Fastest · A → B → C → D · 6 min':'Fewest roads · A → D · 9 min'}</div>
  </>;
}
