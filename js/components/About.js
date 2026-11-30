function About(){
 return html`<section id="about" className="px-6 py-28 md:px-10"><div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">
  <${Reveal}><${Portrait} src=${IMAGES.portraitAbout} className="aspect-[4/5] w-full md:sticky md:top-28"/><//>
  <${Reveal} delay=${120}><${H} className="display text-5xl md:text-7xl">I write what I have seen up close.<//>
   <div className="serif mt-8 space-y-5 text-[1.35rem] leading-[1.6] text-[var(--ink2)]">
    <p>By day I am a critical care nurse. By night, and in every gap between, I am a screenwriter. Both jobs teach the same thing: pay attention, because people show you who they are in the smallest moments.</p>
    <p>My path began on stage and behind the camera, as a monologue narrator, a continuity assistant and a stage manager. It went through the Maisha Film Lab, where my short film Broken won, to a synopsis that became the Netflix feature Disconnect.</p>
    <p>I have written for television, directed on a phone from the middle of a pandemic, and told stories live in rooms full of strangers. What I want from all of it is the same: a story that makes someone feel less alone.</p></div>
   <dl className="mt-10 grid grid-cols-2 gap-6 border-t pt-8 text-sm" style=${{borderColor:'var(--line)'}}>
    <div><dt className="text-[var(--mute)]">Education</dt><dd className="mt-1">MSc Nursing, Critical Care, University of Nairobi, 2022. BSc Nursing, 2014.</dd></div>
    <div><dt className="text-[var(--mute)]">Craft</dt><dd className="mt-1">Screenwriting, story development, storyboarding, script supervision, production management.</dd></div></dl>
  <//></div></section>`;
}
