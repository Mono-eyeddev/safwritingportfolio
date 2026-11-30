function Services(){
 const [o,setO]=useState(0);
 return html`<section id="services" className="bg-[var(--bg2)] px-6 py-28 md:px-10"><div className="mx-auto max-w-4xl">
  <${Reveal}><${H} className="display text-5xl md:text-7xl">Ways we can work together<//><//>
  <div className="mt-12">${services.map(([t,d],i)=>html`<button key=${t} className="svc block w-full py-7 text-left" aria-expanded=${o===i} onClick=${()=>setO(o===i?-1:i)}>
   <span className="flex items-center justify-between"><span className="serif text-3xl md:text-4xl">${t}</span><span className="plus"><${Icon} d=${I.plus} size=${24}/></span></span>
   <span className="more block max-w-xl pt-3 text-[var(--ink2)]">${d}</span></button>`)}</div></div></section>`;
}
