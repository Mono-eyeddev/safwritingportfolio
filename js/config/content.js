/* Publications (name, note, optional logo path), services and testimonials (quote, role, optional photo path). */

/* ---------- experience & other writing ---------- */

const experience = [
 ['2015','Production Manager / Screenwriter','Tree House Media'],
 ['2015','Stage Manager','Fireplace Event'],
 ['2012 – 2014','Contributing Writer','Campus Chronicles'],
 ['2011','Monologue Narrator','Actors Challenge'],
 ['2010','Continuity','Chromatic Pictures'],
 ['Freelance','Storyteller / Performer','Urban Nite, Story Moja & Tales and Stories']
];

const otherWorks = [
 ['Contributing Writer','Ngoma TV','Additional written contributions'],
 ['Blog','Lady on Paper','Personal writing platform · Now defunct'],
 ['Guest Post','Meet Her Parents','Guest contribution']
];

function Experience(){
 return html`
 <section id="experience" className="relative overflow-hidden bg-[var(--bg2)] px-6 py-28 md:px-10 md:py-36">

  <div className="mx-auto max-w-6xl">

   <${Reveal}>
    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
     <div>
      <p className="mb-5 text-xs uppercase tracking-[.24em] text-[var(--mute)]">
       A body of work · Selected history
      </p>
      <${H} className="display text-5xl leading-[.95] md:text-7xl">
       Experience & everything in between.
      <//>
     </div>

    </div>
   <//>

   <div className="mt-20 grid gap-16 lg:grid-cols-[1.35fr_.85fr] lg:gap-20">

    <!-- EXPERIENCE TIMELINE -->

    <div>
     <div className="mb-8 flex items-center justify-between border-b pb-5" style=${{borderColor:'var(--line)'}}>
      <h3 className="serif text-3xl">Experience</h3>
      <span className="text-xs tracking-[.15em] text-[var(--mute)]">01 — 06</span>
     </div>

     <div>
      ${experience.map(([year,role,company],i)=>html`
       <div key=${i} className="group grid grid-cols-[85px_1fr] gap-4 border-b py-7 transition-colors sm:grid-cols-[105px_1fr] md:gap-8" style=${{borderColor:'var(--line)'}}>

        <div className="pt-1">
         <span className="text-xs font-medium tracking-wide text-[var(--mute)]">${year}</span>
        </div>

        <div>
         <div className="flex items-start justify-between gap-4">
          <div>
           <h4 className="serif text-2xl leading-tight transition-opacity group-hover:opacity-65 md:text-3xl">
            ${role}
           </h4>
           <p className="mt-2 text-sm text-[var(--mute)]">${company}</p>
          </div>
          <span className="pt-1 text-sm text-[var(--mute)] opacity-50">0${i+1}</span>
         </div>
        </div>

       </div>
      `)}
     </div>
    </div>

    <!-- OTHER WRITTEN WORKS -->

    <div>
     <div className="mb-8 flex items-center justify-between border-b pb-5" style=${{borderColor:'var(--line)'}}>
      <h3 className="serif text-3xl">Other written works</h3>
      <span className="text-xs tracking-[.15em] text-[var(--mute)]">02 — 04</span>
     </div>

     <div className="grid gap-4">
      ${otherWorks.map(([type,title,description],i)=>html`
       <article key=${i} className="group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1" style=${{borderColor:'var(--line)',background:'var(--bg)'}}>

        <div className="flex items-center justify-between">
         <span className="text-[10px] uppercase tracking-[.2em] text-[var(--mute)]">${type}</span>
         <span className="text-xs text-[var(--mute)]">0${i+1}</span>
        </div>

        <h4 className="serif mt-7 text-3xl leading-tight md:text-4xl">
         ${title}
        </h4>

        <p className="mt-3 text-sm leading-relaxed text-[var(--mute)]">
         ${description}
        </p>

        <div className="mt-7 h-px w-10 transition-all duration-300 group-hover:w-full" style=${{background:'var(--ink)',opacity:.35}}/>

       </article>
      `)}
     </div>

     <p className="mt-6 text-xs leading-relaxed text-[var(--mute)]">
      A selection of additional contributions and independent writing.
     </p>
    </div>

   </div>

  </div>
 </section>
 `;
}

const pubs=[['Netflix','Disconnect, original story, 2018'],['Maisha Film Lab','Winner, 2016'],['Women in Film Awards','Two-time nominee, 2020/21'],['Kisima Awards','Best short film nominee, 2021'],['Kenya Film Commission','Finalist, mobile phone film competition, 2020'],['Ngoma TV','Contributing writer, 2016']];
const services=[['Screenwriting','Short film, television and feature scripts, from first idea to a shooting draft.'],['Story development','Loglines, treatments, character work and storyboarding that turn a spark into a plan.'],['Creative writing','Monologues, spoken word and narrative pieces written for the voice and the stage.'],['Script supervision','Continuity on set so every scene joins up the way it was written.'],['Content creation','Articles and stories on health, nursing and everyday life, written with care and research.'],['Proofreading and editing','A close read that tightens language without changing your voice.']];
const quotes = [
  [
    'A rare creative who understands how to turn an idea into a compelling visual story. The attention to detail and commitment to quality made the entire experience exceptional.',
    'Creative Director, Nairobi'
  ],
  [
    'From the initial concept to the final delivery, the creative vision was clear, thoughtful and intentional. Every detail felt carefully considered.',
    'Film Producer, Kenya'
  ],
  [
    'Working together was an excellent experience. The ability to combine storytelling, design and strategy brought a fresh perspective to the project.',
    'Brand Strategist, Nairobi'
  ],
  [
    'Professional, imaginative and deeply invested in the work. The final result captured exactly what we wanted to communicate.',
    'Founder, Creative Agency'
  ],
  [
    'A strong eye for detail and an understanding of visual identity that goes beyond aesthetics. The work speaks for itself.',
    'Marketing Director, Kenya'
  ],
  [
    'An impressive balance of creativity and execution. Ideas were translated into meaningful visuals with consistency and purpose.',
    'Producer, East Africa'
  ]
];

