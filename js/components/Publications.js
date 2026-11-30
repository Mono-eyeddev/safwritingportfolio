function Pubs(){
 return html`<section id="publications" className="px-6 py-28 md:px-10"><div className="mx-auto max-w-6xl">
  <${Reveal}><${H} className="display text-5xl md:text-7xl">Recognition and credits<//><//>
  <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border sm:grid-cols-2 lg:grid-cols-3" style=${{background:'var(--line)',borderColor:'var(--line)'}}>${pubs.map(([n,d,logo])=>html`<div key=${n} className="bg-[var(--bg)] p-9">${logo?html`<img src=${logo} alt=${n} loading="lazy" className="h-10 w-auto object-contain"/>`:html`<div className="serif text-3xl font-semibold tracking-tight">${n}</div>`}<p className="mt-3 text-sm text-[var(--mute)]">${d}</p></div>`)}</div></div></section>`;
}
