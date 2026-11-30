/* Shared building blocks: Pic (image with fallback), Icon, Reveal, H, Marquee, ScrollTop, Btn. */
/* ---------- helpers ---------- */
const Pic=({src,alt='',className='h-full w-full object-cover'})=>{const [ok,setOk]=useState(true);return src&&ok?html`<img src=${src} alt=${alt} loading="lazy" decoding="async" onError=${()=>setOk(false)} className=${className}/>`:null};
const Icon=({d,size=18})=>html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${d}/></svg>`;
const I={arrow:'M5 12h14M13 6l6 6-6 6',mail:'M4 6h16v12H4zM4 7l8 6 8-6',phone:'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',x:'M6 6l12 12M18 6L6 18',menu:'M4 8h16M4 16h16',back:'M19 12H5M11 6l-6 6 6 6',plus:'M12 5v14M5 12h14',sun:'M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',moon:'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z',up:'M12 19V5M6 11l6-6 6 6',yt:'M3 8a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3zM10 9l5 3-5 3z'};
function Reveal({children,className='',delay=0}){
 const r=useRef(null);const [v,setV]=useState(false);
 useEffect(()=>{const e=r.current;if(!e||!('IntersectionObserver' in window)){setV(true);return}
  const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){setV(true);o.disconnect()}},{threshold:.15});o.observe(e);return()=>o.disconnect()},[]);
 return html`<div ref=${r} className=${'rv '+(v?'in ':'')+className} style=${{transitionDelay:delay+'ms'}}>${children}</div>`;
}
function H({children,className}){
 const r=useRef(null);const [v,setV]=useState(false);
 useEffect(()=>{const e=r.current;if(!e||!('IntersectionObserver' in window)){setV(true);return}const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){setV(true);o.disconnect()}},{threshold:.3});o.observe(e);return()=>o.disconnect()},[]);
 return html`<h2 ref=${r} className=${className+(v?' in':'')} aria-label=${children}>${String(children).split(' ').map((w,i)=>html`<span key=${i} className="hw" aria-hidden="true"><i style=${{transitionDelay:i*80+'ms'}}>${w}</i></span>`)}</h2>`;
}
function Marquee(){
 const items=['Broken','Frontliner','Blurred','Disconnect','Chamaa','Yo-Yo','Big Girl, Small World','theatrethursdayke'];const row=[...items,...items];
 return html`<div aria-hidden="true" className="overflow-hidden border-y py-6" style=${{borderColor:'var(--line)'}}><div className="marq display text-5xl md:text-7xl">${row.map((t,i)=>html`<span key=${i} className="mx-8 whitespace-nowrap">${t}<span className="mx-8 opacity-30">/</span></span>`)}</div></div>`;
}
const tilt=e=>{if(reduce)return;const c=e.currentTarget.querySelector('.cover'),b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;c.style.transform=`perspective(900px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`};
const untilt=e=>{e.currentTarget.querySelector('.cover').style.transform=''};
function ScrollTop(){
 const [p,setP]=useState(0);useEffect(()=>{const f=()=>setP(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight));f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 const show=p>.06,C=2*Math.PI*20;
 return html`<button onClick=${()=>window.scrollTo({top:0,behavior:reduce?'auto':'smooth'})} aria-label="Scroll to top" tabIndex=${show?0:-1} className="fixed z-40 flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500" style=${{right:'max(1.25rem,env(safe-area-inset-right,0px))',bottom:'calc(env(safe-area-inset-bottom,0px) + 1.25rem)',background:'var(--glass)',backdropFilter:'blur(14px)',WebkitBackdropFilter:'blur(14px)',borderColor:'var(--line)',opacity:show?1:0,transform:show?'none':'translateY(20px)',pointerEvents:show?'auto':'none'}}><svg className="absolute inset-0 -rotate-90" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray=${C} strokeDashoffset=${C*(1-p)}/></svg><${Icon} d=${I.up} size=${18}/></button>`;
}
function ScrollWords({text,className}){
 const ref=useRef(null);const words=text.split(' ');
 useEffect(()=>{const el=ref.current;const sp=[...el.querySelectorAll('span')];
  const f=()=>{const b=el.getBoundingClientRect(),h=innerHeight;let p=(h*.85-b.top)/(b.height+h*.35);p=Math.max(0,Math.min(1,p));
   sp.forEach((s,i)=>{const t=reduce?1:Math.max(.14,Math.min(1,p*sp.length*1.15-i+.2));s.style.opacity=t});};
  f();addEventListener('scroll',f,{passive:true});addEventListener('resize',f);return()=>{removeEventListener('scroll',f);removeEventListener('resize',f)}},[]);
 return html`<p ref=${ref} className=${className}>${words.map((w,i)=>html`<span key=${i} style=${{opacity:.14,transition:'opacity .25s'}}>${w}${' '}</span>`)}</p>`;
}
const Btn=({href,onClick,children,dark})=>{const r=useRef(null);
 const mv=e=>{if(reduce)return;const b=r.current.getBoundingClientRect();r.current.style.transform=`translate(${(e.clientX-b.left-b.width/2)*.25}px,${(e.clientY-b.top-b.height/2)*.4}px)`};
 return html`<a ref=${r} onMouseMove=${mv} onMouseLeave=${()=>{r.current.style.transform=''}} href=${href} onClick=${onClick} className=${'inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-transform duration-300 hover:opacity-85 '+(dark?'bg-[#f4f1ea] text-[#0d0d0d]':'bg-[var(--ink)] text-[var(--bg)]')}>${children}</a>`};

