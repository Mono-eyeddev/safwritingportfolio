
function About(){
 const achievements = [
  ['2016','Romantic Comedy KE','Competition winner'],
  ['2016','BROKEN','Maisha Film Lab winner'],
  ['2020','FRONTLINER','Kenya Film Commission finalist'],
  ['2020','BLURRED','Rode Reel'],
  ['2020–21','THEATRE THURSDAY KE','Online monologue series'],
  ['2024','BIG GIRL, SMALL WORLD','Showmax · All-female writing team']
 ];

 return html`
 <section id="about" className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36">

  <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full opacity-[0.07] blur-3xl"
   style=${{background:'var(--ink)'}}></div>

  <div className="relative mx-auto max-w-7xl">

   <${Reveal}>
    <div className="mb-14 flex items-center justify-between border-b pb-5"
     style=${{borderColor:'var(--line)'}}>
     <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--mute)]">
      The person behind the stories
     </span>
     <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--mute)]">
      About / 01
     </span>
    </div>
   <//>

   <div className="grid gap-14 lg:grid-cols-[1.25fr_.75fr] lg:gap-20">

    <div>
     <${Reveal}>
      <p className="mb-7 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--mute)]">
       A little about me
      </p>

      <${H} className="display max-w-4xl text-6xl leading-[0.95] tracking-[-0.055em] md:text-8xl">
       I write what I have seen <span className="italic text-[var(--mute)]">up close.</span>
      <//>
     <//>

     <${Reveal} delay=${100}>
      <div className="mt-12 max-w-3xl space-y-7">

       <p className="serif text-2xl leading-[1.5] text-[var(--ink)] md:text-3xl">
        A nerdy artist, a nurse in academia and a screenwriter. Three parts of one curious mind.
       </p>

       <p className="text-base leading-[1.9] text-[var(--ink2)]">
        Armed with an MSc in Nursing – Critical Care and more than a decade of writing, learning and creative exploration, Safina Iqbal moves between the worlds of healthcare and storytelling.
       </p>

       <p className="text-base leading-[1.9] text-[var(--ink2)]">
        Her fascination with writing began at university. What started as an infatuation with words grew into a body of work spanning short films, television, screenwriting and live performance.
       </p>

       <p className="text-base leading-[1.9] text-[var(--ink2)]">
        From her Maisha Film Lab-winning debut short film BROKEN to FRONTLINER, BLURRED and the Showmax series BIG GIRL, SMALL WORLD, her work explores the complexity of people and the stories that make us human.
       </p>

       <p className="serif border-l-2 pl-6 text-2xl italic leading-relaxed text-[var(--ink)]"
        style=${{borderColor:'var(--ink)'}}>
        Between caring for lives and creating stories, there is always something worth paying attention to.
       </p>

      </div>
     <//>
    </div>

    <div className="flex flex-col gap-5">

     <${Reveal} delay=${120}>
      <div className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl border p-8 backdrop-blur-xl md:p-10"
       style=${{
        background:'var(--glass)',
        borderColor:'var(--line)',
        boxShadow:'0 15px 50px rgba(0,0,0,0.045)'
       }}>

       <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[var(--mute)]">
         Two worlds
        </span>
        <span className="text-xs text-[var(--mute)]">01 / 02</span>
       </div>

       <div className="relative z-10 mt-12">
        <p className="serif text-6xl italic md:text-7xl">Care.</p>
        <p className="serif mt-1 text-6xl md:text-7xl">Create.</p>
       </div>

       <div className="mt-10 flex items-end justify-between border-t pt-5"
        style=${{borderColor:'var(--line)'}}>
        <p className="max-w-[190px] text-xs leading-relaxed text-[var(--mute)]">
         Two different disciplines. One constant curiosity about people.
        </p>
        <span className="serif text-5xl italic text-[var(--mute)]">S.</span>
       </div>
      </div>
     <//>

     <${Reveal} delay=${200}>
      <div className="rounded-3xl border p-8 backdrop-blur-xl md:p-9"
       style=${{
        background:'var(--glass)',
        borderColor:'var(--line)'
       }}>
       <div className="flex items-center justify-between">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--mute)]">
         The storyteller
        </p>
        <span className="text-xs text-[var(--mute)]">02 / 02</span>
       </div>

       <p className="serif mt-6 text-3xl leading-tight">
        Finding the extraordinary in ordinary human experiences.
       </p>

       <div className="mt-8 flex flex-wrap gap-2">
        ${['Screenwriting','Story development','Storyboarding','Script supervision','Production management'].map(item=>html`
         <span key=${item} className="rounded-full border px-3 py-2 text-[10px] tracking-wide"
          style=${{borderColor:'var(--line)',color:'var(--ink2)'}}>
          ${item}
         </span>
        `)}
       </div>
      </div>
     <//>

     <${Reveal} delay=${260}>
      <div className="rounded-3xl border p-8 backdrop-blur-xl"
       style=${{
        background:'var(--glass)',
        borderColor:'var(--line)'
       }}>
       <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--mute)]">
        Academic background
       </p>

       <div className="mt-6 space-y-5">
        <div>
         <p className="serif text-2xl">MSc Nursing</p>
         <p className="mt-1 text-sm text-[var(--mute)]">Critical Care</p>
        </div>
        <div className="border-t pt-5" style=${{borderColor:'var(--line)'}}>
         <p className="text-xs text-[var(--mute)]">A decade of creative practice</p>
         <p className="mt-1 text-sm text-[var(--ink2)]">Writing, film and storytelling</p>
        </div>
       </div>
      </div>
     <//>

    </div>
   </div>

   <${Reveal} delay=${150}>
    <div className="mt-24 border-t pt-10" style=${{borderColor:'var(--line)'}}>

     <div className="mb-10 flex items-end justify-between gap-5">
      <div>
       <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--mute)]">
        A few milestones
       </p>
       <h3 className="serif mt-3 text-4xl md:text-5xl">
        Work, recognition & credits.
       </h3>
      </div>
      <span className="hidden text-xs text-[var(--mute)] md:block">
       Selected credits / 03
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

     <div className="mt-12 grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border p-7 backdrop-blur-xl"
       style=${{background:'var(--glass)',borderColor:'var(--line)'}}>
       <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--mute)]">
        Women in Film Awards
       </p>
       <p className="serif mt-4 text-4xl">Three-time nominee</p>
       <p className="mt-2 text-sm leading-relaxed text-[var(--mute)]">
        Recognition including Best Scriptwriter in a Short Film and Best Newcomer Producer.
       </p>
      </div>

      <div className="rounded-2xl border p-7 backdrop-blur-xl"
       style=${{background:'var(--glass)',borderColor:'var(--line)'}}>
       <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--mute)]">
        Kalasha Awards
       </p>
       <p className="serif mt-4 text-4xl">BLURRED</p>
       <p className="mt-2 text-sm leading-relaxed text-[var(--mute)]">
        Best Short Film nomination.
       </p>
      </div>
     </div>

    </div>
   <//>

  </div>
 </section>`;
}
