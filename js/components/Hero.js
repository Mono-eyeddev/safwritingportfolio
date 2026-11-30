function Portrait({className='',src,alt='Portrait of Safina Iqbal'}){
 const [ok,setOk]=useState(true);
 if(src&&ok)return html`<div className=${'relative overflow-hidden rounded-[2rem] '+className}><img src=${src} alt=${alt} decoding="async" onError=${()=>setOk(false)} className="h-full w-full object-cover"/></div>`;
 return html`<div role="img" aria-label="Portrait placeholder for Safina Iqbal. Replace with an editorial photograph." className=${'relative overflow-hidden rounded-[2rem] '+className} style=${{background:'linear-gradient(165deg,#e9e3d6 0%,#b9ae9a 55%,#2a2824 100%)'}}>
  <div className="serif absolute inset-0 flex items-end p-8 text-[#faf8f3]" style=${{fontSize:'clamp(5rem,14vw,11rem)',lineHeight:.8,letterSpacing:'-.04em',textShadow:'0 2px 30px rgba(0,0,0,.25)'}}>SI</div></div>`;
}
function Hero({onGo}){
 const lines=['Some stories','are written.','Others are felt.'];
 const ref=useRef(null);
 useEffect(()=>{if(reduce)return;const f=()=>{ref.current&&ref.current.style.setProperty('--py',Math.min(scrollY,900)*.12)};addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 const mm=e=>{if(reduce)return;const b=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',(e.clientX-b.left)+'px');e.currentTarget.style.setProperty('--my',(e.clientY-b.top)+'px')};
 return html`<section ref=${ref} onMouseMove=${mm} id="home" className="grain relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32 md:px-10">
  <div aria-hidden="true" className="orb" style=${{width:420,height:420,background:'#e3d6bd',top:'8%',right:'10%'}}></div><div aria-hidden="true" className="orb" style=${{width:360,height:360,background:'#cfd8d6',bottom:0,left:'-5%',animationDelay:'-6s'}}></div><div aria-hidden="true" className="spot"></div>${IMAGES.heroBackdrop&&html`<img src=${IMAGES.heroBackdrop} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-25"/>`}
  <div className="relative mx-auto grid w-full max-w-6xl items-end gap-12 md:grid-cols-12">
   <div className="md:col-span-7">
    <h1 className="display" style=${{fontSize:'clamp(3.2rem,9vw,8.2rem)'}}>${lines.map((l,i)=>html`<span key=${i} className="hero-line"><span style=${{animationDelay:(reduce?0:2.5)+i*.18+'s'}}>${l}</span></span>`)}</h1>
    <p className="mt-8 max-w-md text-[17px] leading-relaxed text-[var(--ink2)]">I’m Safina Iqbal. A writer, storyteller, and observer of the world, turning thoughts into words and words into meaningful experiences.</p>
    <p className="mt-3 max-w-md text-sm text-[var(--mute)]">Screenwriter, director and registered nurse, Nairobi.</p>
    <div className="mt-9"><${Btn} href="#writing" onClick=${e=>{e.preventDefault();onGo('writing')}}>Discover My Work <${Icon} d=${I.arrow}/><//></div>
   </div>
   <div className="md:col-span-5" style=${{transform:'translateY(calc(var(--py,0) * -1px))'}}><${Portrait} src=${IMAGES.portraitHero} className="aspect-[4/5] w-full"/></div>
  </div></section>`;
}
