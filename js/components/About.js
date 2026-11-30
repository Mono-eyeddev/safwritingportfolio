
function About(){
 return html`
 <section id="about" className="relative overflow-hidden px-6 py-28 md:px-10 md:py-36">

  <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full opacity-[0.07] blur-3xl"
   style=${{background:'var(--ink)'}}></div>

  <div className="relative mx-auto max-w-7xl">

   <${Reveal}>
    <div className="mb-12 flex items-center justify-between border-b pb-5"
     style=${{borderColor:'var(--line)'}}>
     <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--mute)]">
      The person behind the stories
     </span>
     <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--mute)]">
      About / 01
     </span>
    </div>
   <//>

   <div className="grid gap-16 lg:grid-cols-[1.35fr_.65fr] lg:gap-20">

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
        By day I am a critical care nurse. By night, and in every gap between, I am a screenwriter.
       </p>

       <p className="text-base leading-[1.9] text-[var(--ink2)]">
        Both jobs teach the same thing: pay attention, because people show you who they are in the smallest moments.
       </p>

       <p className="text-base leading-[1.9] text-[var(--ink2)]">
        My path began on stage and behind the camera, as a monologue narrator, a continuity assistant and a stage manager. It went through the Maisha Film Lab, where my short film Broken won, to a synopsis that became the Netflix feature Disconnect.
       </p>

       <p className="text-base leading-[1.9] text-[var(--ink2)]">
        I have written for television, directed on a phone from the middle of a pandemic, and told stories live in rooms full of strangers.
       </p>

       <p className="serif border-l-2 pl-6 text-2xl italic leading-relaxed text-[var(--ink)]"
        style=${{borderColor:'var(--ink)'}}>
        What I want from all of it is the same: a story that makes someone feel less alone.
       </p>
      </div>
     <//>
    </div>

    <div className="flex flex-col gap-6">

     <${Reveal} delay=${120}>
      <div className="relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl p-8 md:p-10"
       style=${{background:'var(--ink)',color:'var(--bg)'}}>

       <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.25em] opacity-60">Two worlds</span>
        <span className="text-xs opacity-50">01 / 02</span>
       </div>

       <div className="relative z-10">
        <p className="serif text-5xl italic md:text-6xl">Care.</p>
        <p className="serif mt-1 text-5xl italic md:text-6xl">Create.</p>
       </div>

       <div className="flex items-end justify-between">
        <p className="max-w-[190px] text-xs leading-relaxed opacity-65">
         Two different disciplines. One constant curiosity about people.
        </p>
        <span className="text-4xl font-light opacity-30">S.</span>
       </div>
      </div>
     <//>

     <${Reveal} delay=${200}>
      <div className="rounded-2xl border p-8 md:p-9" style=${{borderColor:'var(--line)'}}>
       <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--mute)]">
        The storyteller
       </p>
       <p className="serif mt-5 text-3xl leading-tight">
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

    </div>
   </div>

   <${Reveal} delay=${150}>
    <div className="mt-24 border-t pt-10" style=${{borderColor:'var(--line)'}}>
     <div className="mb-10 flex items-center justify-between">
      <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[var(--mute)]">
       Background & education
      </p>
      <span className="text-xs text-[var(--mute)]">02 / 02</span>
     </div>

     <div className="grid gap-10 md:grid-cols-2">

      <div>
       <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[var(--mute)]">
        Academic background
       </p>

       <div className="space-y-5">
        <div className="flex items-start justify-between gap-5 border-b pb-5"
         style=${{borderColor:'var(--line)'}}>
         <div>
          <p className="serif text-xl">MSc Nursing, Critical Care</p>
          <p className="mt-1 text-sm text-[var(--mute)]">University of Nairobi</p>
         </div>
         <span className="text-xs text-[var(--mute)]">2022</span>
        </div>

        <div className="flex items-start justify-between gap-5">
         <div>
          <p className="serif text-xl">BSc Nursing</p>
          <p className="mt-1 text-sm text-[var(--mute)]">Nursing education</p>
         </div>
         <span className="text-xs text-[var(--mute)]">2014</span>
        </div>
       </div>
      </div>

      <div>
       <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[var(--mute)]">
        Areas of practice
       </p>

       <div className="grid grid-cols-2 gap-3">
        ${['Critical care nursing','Film writing','Story development','Creative direction'].map((item,i)=>html`
         <div key=${item} className="flex min-h-[85px] items-end rounded-xl border p-4"
          style=${{borderColor:'var(--line)'}}>
          <div>
           <span className="mb-2 block text-[10px] text-[var(--mute)]">0${i+1}</span>
           <p className="text-sm font-medium">${item}</p>
          </div>
         </div>
        `)}
       </div>
      </div>

     </div>
    </div>
   <//>

  </div>
 </section>`;
}
