import { ServiceScene, DispatchNotes } from './ServiceScene';
import React, { useState, useEffect } from 'react';
import { ArrowUpRight, GitBranch, Package, Globe, Star } from 'lucide-react';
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

  const filters = [['all','All'],['cloud-web','Cloud & Web'],['algorithms','Algorithms'],['concept','Mobile & Systems']];
  const matches = (id) => projectsData.filter(p => id === 'all' || id === p.category);
  return (
    <section id="projects" className="relative max-w-7xl mx-auto px-6 py-20 border-t border-white/5 reveal">
      <header className="work-heading">
        <h2>Selected projects</h2>
        <div className="work-filters">
          {filters.map(([id,label]) => <button key={id} aria-pressed={activeFilter===id}
            onClick={()=>setActiveFilter(id)}>{label}</button>)}
        </div>
      </header>
      <div>
        {matches(activeFilter).map(p => (
          <article key={p.id} className="work-row">
            <div className="work-title">
              <h3>{p.id==='detail-me' ? 'Detail Me' : p.title}</h3>
              <p>{credits[p.id]}</p>
            </div>
            <div className="work-art">
              <Visual project={p}/>
            </div>
            <div className="work-body">
              <p>{stories[p.id]}</p>
              <p className="work-tools">{p.tags.join('  ·  ')}</p>
              <div className="work-links">
                {p.id==='detail-me' && <DispatchNotes/>}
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

const credits = {
  luxora: 'Home concierge service · SLTC Group 08',
  'detail-me': 'Mobile technician booking · Team project',
  portfolio: 'Personal project · 2026',
  'smart-city': 'Java coursework · 2025'
};

const stories = {
  luxora: 'What happens when a homeowner asks for a service outside their plan? I worked through questions like this with our team, wrote the booking and cancellation rules, and mapped out the chatbot conversations.',
  'detail-me': 'A customer needs a technician. Who’s nearby, and who can take the job? I mapped the booking screens and designed the API requests that connect each step, from choosing a location to confirming a technician.',
  portfolio: 'I wanted people to be able to explore my work from a terminal. Try the projects command in either shell. I built both in React and used the GitHub API to keep repository details current.',
  'smart-city': 'I used Java to model roads and intersections. In this example, the direct road takes nine minutes. Taking three shorter roads gets you there in six. Switch between the algorithms to see why.'
};

function Visual({project:p}) {
  const [step,setStep] = useState(0);
  const caption = 'text-xs font-mono uppercase tracking-wider text-slate-400';
  if(p.id==='smart-city') return <RouteDemo/>;
  if (p.id === 'luxora' || p.id === 'detail-me') return <ServiceScene project={p}/>;
  const steps=[
    [GitBranch,'Push','A commit on the deployment branch triggers GitHub Actions.'],
    [Package,'Build','GitHub Actions builds the React site with Vite.'],
    [Globe,'Publish','GitHub Pages serves the compiled HTML, CSS and JavaScript.']
  ];
  return <>
    <div className={caption}>Deployment workflow</div>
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
