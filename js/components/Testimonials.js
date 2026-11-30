function Testimonials(){
 const [i,setI]=useState(0);const q=quotes[i];
 return html`<section className="px-6 py-28 md:px-10"><div className="mx-auto max-w-4xl">
  <figure aria-live="polite"><blockquote key=${i} className="serif rv in text-3xl leading-[1.25] md:text-5xl">${q[0]}</blockquote><figcaption className="mt-8 text-sm text-[var(--mute)]">${q[2]&&html`<img src=${q[2]} alt="" className="mr-3 inline-block h-10 w-10 rounded-full object-cover align-middle"/>`}${q[1]}</figcaption></figure>
  <div className="mt-10 flex gap-3" role="group" aria-label="Testimonials">${quotes.map((_,k)=>html`<button key=${k} aria-label=${'Show testimonial '+(k+1)} aria-current=${i===k} onClick=${()=>setI(k)} className=${'h-1.5 rounded-full transition-all '+(i===k?'w-10 bg-[var(--ink)]':'w-4 bg-[var(--line)]')}/>`)}</div></div></section>`;
}
