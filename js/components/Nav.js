/* ---------- navigation ---------- */
function Nav({onGo}){
 const [open,setOpen]=useState(false);const [cur,setCur]=useState('home');const [hide,setHide]=useState(false);const [theme,setTheme]=useState(document.documentElement.dataset.theme);
 const flip=()=>{const n=theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;setTheme(n);try{localStorage.setItem('theme',n)}catch(e){}};
 useEffect(()=>{let l=scrollY;const f=()=>{const y=scrollY;setHide(y>l&&y>300);l=y};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 useEffect(()=>{const ids=nav.map(n=>n[1]);const f=()=>{let c='home';ids.forEach(i=>{const e=document.getElementById(i);if(e&&e.getBoundingClientRect().top<innerHeight*.4)c=i});setCur(c)};f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 const go=(e,id)=>{e.preventDefault();setOpen(false);onGo(id)};
 return html`<header className="fixed left-0 right-0 z-50 px-3 md:px-6" style=${{top:'calc(env(safe-area-inset-top,0px) + 10px)',transform:hide&&!open?'translateY(-150%)':'none',transition:'transform .5s cubic-bezier(.2,.7,.2,1)'}}>
  <nav aria-label="Primary" className="mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-2.5" style=${{background:'var(--glass)',backdropFilter:'saturate(180%) blur(18px)',WebkitBackdropFilter:'saturate(180%) blur(18px)',borderColor:'var(--line)'}}>
   <a href="#home" onClick=${e=>go(e,'home')} className="serif text-xl font-semibold tracking-tight">${NAME}</a>
   <ul className="hidden items-center gap-7 text-[13px] md:flex">${nav.map(([l,id])=>html`<li key=${id}><a href=${'#'+id} onClick=${e=>go(e,id)} aria-current=${cur===id?'true':undefined} className=${'transition '+(cur===id?'text-[var(--ink)]':'text-[var(--mute)] hover:text-[var(--ink)]')}>${l}</a></li>`)}</ul>
   <div className="flex items-center gap-2"><button onClick=${flip} aria-label=${'Switch to '+(theme==='dark'?'light':'dark')+' mode'} className="rounded-full p-2 transition hover:bg-[var(--line)]"><${Icon} d=${theme==='dark'?I.sun:I.moon} size=${18}/></button><a href="#contact" onClick=${e=>go(e,'contact')} className="hidden rounded-full bg-[#141414] px-4 py-1.5 text-[13px] text-[#faf8f3] md:inline-block">Let’s Talk</a>
   <button className="p-1 md:hidden" aria-label=${open?'Close menu':'Open menu'} aria-expanded=${open} onClick=${()=>setOpen(!open)}><${Icon} d=${open?I.x:I.menu} size=${22}/></button></div>
  </nav>
  ${open&&html`<div className="mx-auto mt-2 max-w-6xl rounded-3xl border p-6 md:hidden" style=${{background:'var(--glass)',backdropFilter:'blur(20px)',WebkitBackdropFilter:'blur(20px)',borderColor:'var(--line)'}}>
   <ul className="serif space-y-3 text-3xl">${nav.map(([l,id])=>html`<li key=${id}><a href=${'#'+id} onClick=${e=>go(e,id)}>${l}</a></li>`)}</ul></div>`}
 </header>`;
}

