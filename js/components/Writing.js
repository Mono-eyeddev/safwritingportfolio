function Writing({onOpen}){
 const [c,setC]=useState('All');const list=stories.filter(s=>c==='All'||s.cat===c);
 return html`<section id="writing" className="bg-[var(--bg2)] px-6 py-28 md:px-10"><div className="mx-auto max-w-6xl">
  <${Reveal}><${H} className="display text-5xl md:text-8xl">Selected writing<//>
  <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">${cats.map(k=>html`<button key=${k} aria-pressed=${c===k} onClick=${()=>setC(k)} className=${'rounded-full border px-4 py-1.5 text-sm transition '+(c===k?'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]':'border-[var(--line)] hover:bg-[var(--bg)]')}>${k}</button>`)}</div><//>
  <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">${list.map((s,i)=>html`<article key=${s.id} className="card group" onMouseMove=${tilt} onMouseLeave=${untilt}>
   <a href=${'#'+s.id} onClick=${e=>{e.preventDefault();onOpen(s.id)}} className="block" aria-label=${'Read '+s.t}>
    <div className="cover rounded-3xl"><div className="bg" style=${{background:s.g}}><${Pic} src=${s.cover} alt=${s.t+' cover'}/>${s.cover&&html`<div aria-hidden="true" className="absolute inset-0" style=${{background:'linear-gradient(to top,rgba(0,0,0,.55),transparent 55%)'}}></div>`}</div><div className="serif absolute bottom-5 left-6 right-6 text-[#faf8f3]" style=${{fontSize:'2.6rem',lineHeight:1,letterSpacing:'-.02em'}}>${s.t}</div></div></a>
   <p className="mt-5 text-[13px] text-[var(--mute)]">${s.cat}, ${s.date}. ${s.min} min read</p>
   <p className="serif mt-2 text-[1.2rem] leading-snug">${s.ex}</p>
   <a href=${'#'+s.id} onClick=${e=>{e.preventDefault();onOpen(s.id)}} className="mt-4 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">Read story <${Icon} d=${I.arrow} size=${15}/></a>
  </article>`)}</div></div></section>`;
}
