
/* ---------- reader ---------- */
function Reader({id,onClose,onOpen}){
 const s=stories.find(x=>x.id===id);
 const [p,setP]=useState(0);
 const ref=useRef(null);

 const idx=stories.indexOf(s);
 const next=stories[(idx+1)%stories.length];

 useEffect(()=>{
  if(ref.current)ref.current.scrollTop=0;

  const f=()=>{
   const e=ref.current;
   if(e)setP(e.scrollTop/Math.max(1,e.scrollHeight-e.clientHeight));
  };

  const e=ref.current;
  e.addEventListener('scroll',f);

  return()=>e.removeEventListener('scroll',f);
 },[id]);

 useEffect(()=>{
  const k=e=>e.key==='Escape'&&onClose();
  addEventListener('keydown',k);
  return()=>removeEventListener('keydown',k);
 },[]);

 const ini=reduce?{}:{
  initial:{opacity:0,y:30},
  animate:{opacity:1,y:0},
  exit:{opacity:0,y:30},
  transition:{duration:.45}
 };

 return html`<${MD} ...${FM.motion?ini:{}} role="dialog" aria-modal="true" aria-label=${s.t} className="fixed inset-0 z-[60] bg-[var(--bg)]">

  <div className="fixed left-0 right-0 top-0 z-10 h-[3px] bg-[var(--line)]" role="progressbar" aria-label="Reading progress" aria-valuenow=${Math.round(p*100)} aria-valuemin="0" aria-valuemax="100">
   <div className="h-full bg-[var(--ink)]" style=${{width:p*100+'%'}}/>
  </div>

  <div ref=${ref} className="h-full overflow-y-auto">

   <div className="sticky top-0 z-[5] flex items-center justify-between px-5 py-4" style=${{background:'var(--glass)',backdropFilter:'blur(16px)',WebkitBackdropFilter:'blur(16px)',paddingTop:'calc(env(safe-area-inset-top,0px) + 16px)'}}>
    <button onClick=${onClose} className="inline-flex items-center gap-2 text-sm">
     <${Icon} d=${I.back} size=${16}/>All writing
    </button>
    <span className="serif text-lg">${NAME}</span>
   </div>

   <article className="mx-auto max-w-2xl px-6 pb-24 pt-16">

    <p className="text-sm text-[var(--mute)]">${s.cat}, ${s.date}. ${s.min} min read</p>

    <h1 className="display mt-4 text-6xl md:text-8xl">${s.t}</h1>

    <div className="my-12 aspect-[16/9] overflow-hidden rounded-3xl" style=${{background:s.g}} role="img" aria-label=${'Cover for '+s.t}>
     <${Pic} src=${s.wide||s.cover} alt=""/>
    </div>

    <p className="serif text-[1.6rem] italic leading-snug text-[var(--ink2)]">${s.ex}</p>

    <div className="serif mt-10 space-y-6 text-[1.35rem] leading-[1.75]">
     ${s.body.map((b,i)=>html`<p key=${i}>${b}</p>`)}
    </div>

    ${(s.gallery||[]).length>0&&html`
     <div className="mt-14 grid gap-4 sm:grid-cols-2">
      ${s.gallery.map((g,i)=>html`
       <figure key=${i} className="overflow-hidden rounded-2xl">
        <${Pic} src=${g.src} alt=${g.alt||''} className="w-full object-cover"/>
        ${g.caption&&html`<figcaption className="mt-2 text-sm text-[var(--mute)]">${g.caption}</figcaption>`}
       </figure>
      `)}
     </div>
    `}

    ${s.pdf&&html`
     <section className="mt-20 border-t pt-10" style=${{borderColor:'var(--line)'}}>
      <p className="text-sm uppercase tracking-[.18em] text-[var(--mute)]">Visual development</p>

      <h2 className="display mt-3 text-4xl md:text-5xl">${s.pdf.title||'Moodboard'}</h2>

      <p className="mt-3 text-sm text-[var(--mute)]">
       Explore the visual direction and creative references behind this project.
      </p>

      <div className="mt-7 overflow-hidden rounded-2xl border bg-white" style=${{borderColor:'var(--line)'}}>
       <iframe
        src=${s.pdf.src+'#toolbar=1&navpanes=0&view=FitH'}
        title=${s.pdf.title||'Project moodboard'}
        className="block h-[70vh] min-h-[500px] w-full"
        loading="lazy"
       />
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
       <a
        href=${s.pdf.src}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 underline underline-offset-4 hover:opacity-60"
       >
        Open full PDF <${Icon} d=${I.arrow} size=${15}/>
       </a>

       <a
        href=${s.pdf.src}
        download
        className="underline underline-offset-4 hover:opacity-60"
       >
        Download moodboard
       </a>
      </div>
     </section>
    `}

    <div className="mt-20 border-t pt-8" style=${{borderColor:'var(--line)'}}>
     <p className="text-sm text-[var(--mute)]">Next story</p>

     <button onClick=${()=>onOpen(next.id)} className="display mt-2 inline-flex items-center gap-3 text-5xl hover:opacity-70">
      ${next.t} <${Icon} d=${I.arrow} size=${28}/>
     </button>
    </div>

   </article>
  </div>
 </${MD}>`;
}
