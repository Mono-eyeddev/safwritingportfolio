
function About(){
 const achievements = [
  ['2016','Romantic Comedy KE','Competition winner'],
  ['2016','BROKEN','Maisha Film Lab winner'],
  ['2020','FRONTLINER','Kenya Film Commission mobile phone competition finalist'],
  ['2020','BLURRED','Rode Reel selection'],
  ['2020–21','THEATRE THURSDAY KE','Online monologue series'],
  ['2024','BIG GIRL, SMALL WORLD','Showmax · All-female writing team']
 ];

 return html`
 <section id="about" className="relative isolate overflow-hidden px-6 py-28 md:px-10 md:py-36">

  <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full opacity-[0.10] blur-[120px]"
   style=${{background:'var(--ink)'}}></div>
  <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full opacity-[0.08] blur-[110px]"
   style=${{background:'var(--ink2)'}}></div>

  <div className="relative mx-auto max-w-7xl">

   <${Reveal}>
    <div className="mb-12 flex items-center justify-between border-b pb-5"
     style=${{borderColor:'var(--line)'}}>
     <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--mute)]">
      About the writer
     </span>
     <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--mute)]">
      Safina Iqbal / 01
     </span>
    </div>
   <//>

   <div className="grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">

    <div>
     <${Reveal}>
      <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[var(--mute)]">
       The person behind the pages
      </p>

      <${H} className="display max-w-4xl text-6xl leading-[0.94] tracking-[-0.055em] md:text-8xl">
       A nerdy artist.
       <span className="block italic text-[var(--mute)]">A nurse.</span>
       A storyteller.
      <//>
     <//>

     <${Reveal} delay=${100}>
      <p className="serif mt-10 max-w-2xl text-2xl leading-relaxed text-[var(--ink2)] md:text-3xl">
       I find stories in the spaces where science, humanity and imagination meet.
      </p>

      <div className="mt-8 max-w-2xl space-y-5 text-sm leading-[1.95] text-[var(--ink2)]">
       <p>
        Safina Iqbal thinks of herself as a nerdy artist, a nurse in academia and a screenwriter. Armed with an MSc in Nursing – Critical Care and a mastery of writing from the self-taught university, both journeys spanning more than ten years.
       </p>
       <p>
        Her infatuation with writing began while she was at university. What started as a fascination with stories evolved into a creative practice across film, television and live performance.
       </p>
       <p>
        From award-winning short films to television writing, Safina is drawn to stories that explore people, their contradictions and the experiences that shape them.
       </p>
      </div>
     <//>
    </div>

    <div className="flex flex-col gap-5">

     <${Reveal} delay=${120}>
      <div className="relative overflow-hidden rounded-3xl border p-7 backdrop-blur-2xl md:p-9"
       style=${{
        background:'var(--glass)',
        borderColor:'var(--line)',
        boxShadow:'0 20px 70px rgba(0,0,0,0.07)'
       }}>
       <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--mute)]">
         Two worlds
        </span>
        <span className="text-xs text-[var(--mute)]">01 / 02</span>
       </div>

       <div className="mt-12">
        <p className="serif text-5xl italic md:text-6xl">Care.</p>
        <p className="serif mt-2 text-5xl md:text-6xl">Create.</p>
       </div>

       <div className="mt-12 grid grid-cols-2 gap-4 border-t pt-5"
        style=${{borderColor:'var(--line)'}}>
        <div>
         <p className="text-xs text-[var(--mute)]">The science</p>
         <p className="mt-1 text-sm font-medium">Critical care nursing</p>
        </div>
        <div>
         <p className="text-xs text-[var(--mute)]">The art</p>
         <p className="mt-1 text-sm font-medium">Screenwriting</p>
        </div>
       </div>
      </div>
     <//>

     <${Reveal} delay=${200}>
      <div className="rounded-3xl border p-7 backdrop-blur-2xl md:p-9"
       style=${{
        background:'var(--glass)',
        borderColor:'var(--line)'
       }}>
       <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--mute)]">
        Education & practice
       </p>

       <div className="mt-7 space-y-6">
        <div>
         <p className="serif text-2xl">MSc Nursing</p>
         <p className="mt-1 text-sm text-[var(--mute)]">Critical Care</p>
        </div>
        <div className="border-t pt-5" style=${{borderColor:'var(--line)'}}>
         <p className="serif text-2xl">The self-taught university</p>
         <p className="mt-1 text-sm text-[var(--mute)]">Writing & storytelling</p>
        </div>
       </div>

       <p className="mt-8 text-xs leading-relaxed text-[var(--mute)]">
        More than a decade of learning, creating and practising across both disciplines.
       </p>
      </div>
     <//>

    </div>
   </div>

   <${Reveal} delay=${100}>
    <div className="mt-24">
     <div className="mb-8 flex items-end justify-between gap-5">
      <div>
       <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--mute)]">
        Selected milestones
       </p>
       <h3 className="serif mt-3 text-4xl md:text-5xl">
        Stories that made their mark.
       </h3>
      </div>
      <span className="hidden text-xs text-[var(--mute)] md:block">
       02 / Selected work
      </span>
     </div>

     <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      ${achievements.map(([year,title,detail],i)=>html`
       <div key=${title}
        className="group rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1"
        style=${{
         background:'var(--glass)',
         borderColor:'var(--line)'
        }}>
        <div className="flex items-center justify-between">
         <span className="text-xs text-[var(--mute)]">${year}</span>
         <span className="text-xs text-[var(--mute)]">0${i+1}</span>
        </div>
        <h4 className="serif mt-8 text-2xl">${title}</h4>
        <p className="mt-2 text-xs leading-relaxed text-[var(--mute)]">${detail}</p>
       </div>
      `)}
     </div>
    </div>
   <//>

   <${Reveal} delay=${120}>
    <div className="mt-20 rounded-3xl border p-8 backdrop-blur-2xl md:p-12"
     style=${{
      background:'var(--glass)',
      borderColor:'var(--line)'
     }}>
     <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:items-center">
      <div>
       <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--mute)]">
        Recognition
       </p>
       <h3 className="serif mt-4 text-4xl md:text-5xl">
        Acknowledgements along the way.
       </h3>
      </div>
      <div className="space-y-4">
       <div className="border-b pb-4" style=${{borderColor:'var(--line)'}}>
        <p className="text-3xl font-light">03</p>
        <p className="mt-1 text-xs text-[var(--mute)]">Women in Film Awards nominations, as stated in her biography</p>
       </div>
       <div className="border-b pb-4" style=${{borderColor:'var(--line)'}}>
        <p className="serif text-2xl">Best Scriptwriter</p>
        <p className="mt-1 text-xs text-[var(--mute)]">Short film recognition</p>
       </div>
       <div>
        <p className="serif text-2xl">Best Short Film</p>
        <p className="mt-1 text-xs text-[var(--mute)]">Kalasha nomination for BLURRED</p>
       </div>
      </div>
     </div>
    </div>
   <//>

  </div>
 </section>`;
}
