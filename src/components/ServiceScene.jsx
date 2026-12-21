import React, {useEffect, useState} from 'react';
import {Pause, Play, ChevronDown} from 'lucide-react';
import './ServiceScene.css';

const concierge = [
  ['Access', 'The homeowner checks which services their subscription covers.'],
  ['Request', 'The homeowner selects a service and describes what needs attention.'],
  ['Match', 'The concierge matches the request with a verified service provider.']
];
const dispatch = [
  ['Request', 'The customer selects a service and marks the job location.'],
  ['Match', 'Check which nearby technicians are free.'],
  ['Assign', 'A technician accepts and heads to the address.']
];

export function ServiceScene({project}) {
  const isDetail = project.id === 'detail-me';
  const steps = isDetail ? dispatch : concierge;
  const [step, select] = useState(0);
  const [manual, setManual] = useState(false);
  const [playing, play] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => { if(preference.matches) play(false); };
    preference.addEventListener('change', stop);
    return () => preference.removeEventListener('change', stop);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => select(s => (s+1)%steps.length), 4600);
    return () => clearInterval(timer);
  }, [playing, steps]);

  return <div className={'scene ' + (isDetail ? 'dispatch' : 'concierge')} data-playing={playing} data-manual={manual}>
    <div className="scene-head">
      <span>{isDetail ? 'Finding a technician' : 'Booking a home visit'}</span>
      <button aria-label={(playing?'Pause ':'Play ')+project.title} onClick={()=>{setManual(false); play(!playing);}}>
        {playing ? <Pause size={14}/> : <Play size={14}/>}
      </button>
    </div>
    <svg viewBox="0 0 440 156" aria-hidden="true" className="scene-art">
      <defs>
        <filter id={'pencil-'+project.id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence baseFrequency=".13" numOctaves="2" seed="7" result="grain"/>
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </defs>
      <g filter={'url(#pencil-'+project.id+')'}>
        {isDetail ? <City step={step}/> : <Villa step={step}/>}
      </g>
    </svg>
    <div className="scene-steps">
      {steps.map(([label],i)=><button key={label} aria-pressed={step===i}
        onClick={()=>{setManual(true); play(false); select(i);}}>
        {label}
      </button>)}
    </div>
    <div className="scene-copy" aria-live={playing?'off':'polite'}>
      {steps.map(([label,copy],i)=><p key={label} style={{gridArea:'1 / 1',visibility:i===step?'visible':'hidden'}}>{copy}</p>)}
    </div>
  </div>
}

function Villa({step}){
  return <>
    <defs>
      <linearGradient id="glass" x2="0" y2="1"><stop stopColor="#615b4a" stopOpacity=".55"/><stop offset="1" stopColor="#879886" stopOpacity=".1"/></linearGradient>
      <linearGradient id="pool"><stop stopColor="#65817d" stopOpacity=".1"/><stop offset=".55" stopColor="#4b8177" stopOpacity=".24"/><stop offset="1" stopColor="#65817d" stopOpacity=".1"/></linearGradient>
    </defs>
    <g fill="#efe6d2" stroke="#514c40" strokeLinejoin="round">
      <path d="M8 125H432M36 119H400M79 113H366"/>
      <path d="M66 119V66H304V119ZM128 66V22H334V119H304V66Z"/>
      <path d="M112 22H349V28H112ZM53 63H317V69H53ZM273 78H376V83H273Z" fill="#bca781" stroke="#615b4a"/>
      <path d="M316 83H365V119H316Z"/>
      <path d="M144 29H266V62H144ZM81 71H191V113H81ZM224 71H290V113H224Z" fill="url(#glass)"/>
      <path d="M172 29V62M203 29V62M234 29V62M108 71V113M135 71V113M162 71V113M257 71V113M322 92H358M322 100H358M322 108H358"/>
      <path d="M279 34H319M279 40H319M279 46H319M279 52H319M279 58H319"/>
      <path d="M197 77H219V119H197Z" fill={step===0?'#cd632d':'#77634e'}/>
      <path d="M88 130H325L364 151H43Z" fill="url(#pool)" stroke="none"/>
      <path className="ripples" d="M82 134H323M61 140H340M50 146H351" stroke="#47746b" strokeDasharray="19 11 39 24" opacity=".55"/>
      {[39,392,410].map((x,i)=><g key={x} transform={'translate('+x+' 118)'}><path d="M0 0V-20"/><path d="M-9 -10Q-12 -26 0 -55Q12 -26 9 -10Z" fill="#728164"/></g>)}
    </g>
    <g fill="#e47835">{[0,1,2].map((s)=><rect key={s} className="room" x={[197,173,225][s]} y={[77,30,72][s]} width={[22,29,31][s]} height={[41,31,40][s]} opacity={s===step ? .88:.08}/>)}</g>
    <g transform={['translate(208 92)','translate(188 44)','translate(241 91)'][step]}>
      <circle className="wave" r="13" stroke="#fff" fill="none"/><circle r="4" fill="#fff"/>
    </g>
    <circle cx="67" cy="25" r="10" fill="#d0773d"/>
  </>
}

function City({step}) {
  const path='M83 111H158V66H270V39H347';
  return <>
    <g stroke="#9daea0" strokeWidth="1.5" fill="#c9d3c1">
      {Array.from({length:18},(_,i)=>{
        const x=[-8,59,165,232,313,381][i%6],y=[-7,46,118][Math.floor(i/6)];
        return <rect key={i} x={x} y={y} width={[53,92,53,68,54,65][i%6]} height={[39,58,48][Math.floor(i/6)]} rx="6"/>
      })}
      <path d="M0 66H440M270 0V156M0 155L127 0M347 0V156M0 91H440" stroke="#f5f1df" strokeWidth="7"/>
      <path d="M0 66H440M270 0V156M0 155L127 0M347 0V156M0 91H440" strokeDasharray="5 5" stroke="#a7ab97"/>
    </g>
    <g fill="#435b51" fontSize="10" fontFamily="monospace"><text x="12" y="22">N ↑</text><text x="291" y="144">Example route</text></g>
    <g transform="translate(347 39)">
      <circle className="wave" r={step===1?41:11} fill="#4b817715" stroke="#47746b"/>
      <path d="M0 1Q-23 -25 0 -27Q23 -25 0 1" fill="#47746b"/><circle cy="-16" r="4" fill="#fffaf0"/>
    </g>
    <path d={path} fill="none" stroke="#b94b28" strokeWidth="3" strokeLinejoin="round" opacity={step===0 ? .15:1} strokeDasharray={step===2?'none':'5 5'}/>
    {[[83,111],[209,39],[307,111]].map(([x,y],i)=><g key={x} transform={'translate('+x+' '+y+')'} opacity={i && step===2 ? .35:1}>
      <circle r="9" stroke="#b94b28" fill="#f9f3de"/><circle r="3.5" fill="#b94b28"/>
    </g>)}
    {step===2 && <g className="vehicle"><circle r="11" fill="#bf542944"/><circle r="5" fill="white" stroke="#b94b28" strokeWidth="2"/></g>}
  </>
}

export function DispatchNotes(){
  return <details className="dispatch-notes">
    <summary>How the booking works <ChevronDown size={16}/></summary>
    <ol>{[
      ['Customer app','Collect the service type, address and preferred time.'],
      ['Booking API','Validate the request and create a pending booking.'],
      ['Matching service','Check location and availability. If nobody accepts, return the request to the queue.'],
      ['Technician app','Confirm acceptance and show the assigned technician to the customer.']
    ].map(([title,text])=><li key={title}><strong>{title}</strong>{text}</li>)}</ol>
  </details>
}
