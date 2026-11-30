
function About(){
  const awards = [
    {
      year:"2016",
      title:"Romantic Comedy KE",
      recognition:"Winner"
    },
    {
      year:"2016",
      title:"Maisha Film Lab",
      recognition:"Winner — BROKEN, debut short film"
    },
    {
      year:"2020",
      title:"Kenya Film Commission",
      recognition:"Finalist — Mobile Phone Film Competition, FRONTLINER"
    },
    {
      year:"2020",
      title:"RØDE Reel",
      recognition:"BLURRED"
    },
    {
      year:"—",
      title:"Women in Film Awards (WIFA)",
      recognition:"Three-time nominee — Best Scriptwriter in a Short Film and Best Newcomer Producer"
    },
    {
      year:"—",
      title:"Kalasha Awards",
      recognition:"Nominee — Best Short Film, BLURRED"
    }
  ];

  const glass = {
    background:"var(--glass)",
    border:"1px solid var(--line)",
    boxShadow:"0 12px 40px rgba(0,0,0,.04)"
  };

  return html`
    <section id="about" className="px-6 py-16 md:px-10 md:py-24">

      <!-- Section heading -->
      <div className="flex items-end justify-between gap-4 mb-9 pb-4 border-b"
        style=${{borderColor:"var(--line)"}}>
        <div>
          <p className="text-[10px] uppercase tracking-[.25em]"
            style=${{color:"var(--mute)"}}>
            The person behind the stories
          </p>
        </div>
        <span className="text-[10px] uppercase tracking-[.2em]"
          style=${{color:"var(--mute)"}}>
          About / 01
        </span>
      </div>

      <!-- Main introduction -->
      <div className="grid lg:grid-cols-[1.35fr_.65fr] gap-10 lg:gap-14">

        <div>
          <${Reveal}>
            <p className="text-[10px] uppercase tracking-[.25em] mb-5"
              style=${{color:"var(--mute)"}}>
              A little about me
            </p>

            <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-.045em] font-medium max-w-2xl">
              I write what I have seen up close.
            </h2>
          <//>

          <div className="mt-8 space-y-4 text-sm leading-[1.85] max-w-2xl"
            style=${{color:"var(--ink2)"}}>

            <p>
              Safina Iqbal thinks of herself as a nerdy artist, a nurse in academia
              and a scriptwriter. Armed with an MSc in Nursing, specialising in
              Critical Care, and more than a decade of self-taught writing
              experience, she brings together the worlds of care, creativity
              and storytelling.
            </p>

            <p>
              Her fascination with writing began during her university years.
              What started as an interest grew into a lasting creative practice,
              spanning screenwriting, stage, monologues and film.
            </p>

            <p>
              Her notable works include <strong>THEATRE THURSDAY KE</strong>,
              an online monologue series, and her contribution to the
              all-female writing team behind <strong>BIG GIRL, SMALL WORLD</strong>
              on Showmax.
            </p>

            <p>
              Whether writing for the screen or exploring stories through
              performance, Safina is drawn to human experiences, nuanced
              characters and the stories that deserve to be told.
            </p>
          </div>

          <blockquote className="mt-7 pl-5 border-l-2 text-base md:text-lg italic leading-relaxed"
            style=${{borderColor:"var(--ink)",color:"var(--ink2)"}}>
            "I am interested in the stories that make us feel, think,
            question and recognise ourselves."
          </blockquote>
        </div>

        <!-- Right side cards -->
        <div className="flex flex-col gap-4">

          <div className="rounded-2xl p-6 md:p-8 min-h-[235px] flex flex-col justify-between"
            style=${glass}>
            <span className="text-[10px] uppercase tracking-[.25em]"
              style=${{color:"var(--mute)"}}>
              The philosophy
            </span>

            <div>
              <h3 className="text-4xl md:text-5xl tracking-[-.05em] leading-none">
                Care.
                <br/>
                Create.
                <br/>
                Connect.
              </h3>
              <p className="text-xs leading-relaxed mt-5 max-w-xs"
                style=${{color:"var(--ink2)"}}>
                A practice shaped by empathy, observation and the
                courage to tell meaningful stories.
              </p>
            </div>
          </div>

          <div className="rounded-2xl p-6 md:p-7"
            style=${glass}>
            <p className="text-[10px] uppercase tracking-[.25em] mb-5"
              style=${{color:"var(--mute)"}}>
              The storyteller
            </p>

            <div className="flex flex-wrap gap-2">
              ${[
                "Screenwriting",
                "Story Development",
                "Nursing",
                "Creative Writing",
                "Monologues",
                "Scriptwriting",
                "Performance",
                "Production"
              ].map(skill => html`
                <span className="px-3 py-2 rounded-full text-[11px] border"
                  style=${{borderColor:"var(--line)",color:"var(--ink2)"}}>
                  ${skill}
                </span>
              `)}
            </div>
          </div>

        </div>
      </div>

      <!-- Education -->
      <div className="mt-16 pt-7 border-t"
        style=${{borderColor:"var(--line)"}}>
        <div className="mb-7">
          <p className="text-[10px] uppercase tracking-[.25em]"
            style=${{color:"var(--mute)"}}>
            Academic background
          </p>
          <h3 className="text-2xl md:text-3xl tracking-[-.035em] mt-2">
            Background & education
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-5">

            <div className="border-b pb-4"
              style=${{borderColor:"var(--line)"}}>
              <p className="text-xs mb-1" style=${{color:"var(--mute)"}}>
                Master's degree
              </p>
              <h4 className="text-base font-medium">
                MSc Nursing — Critical Care
              </h4>
            </div>

            <div className="border-b pb-4"
              style=${{borderColor:"var(--line)"}}>
              <p className="text-xs mb-1" style=${{color:"var(--mute)"}}>
                Professional practice
              </p>
              <h4 className="text-base font-medium">
                Nursing & academia
              </h4>
            </div>

            <div>
              <p className="text-xs mb-1" style=${{color:"var(--mute)"}}>
                Creative development
              </p>
              <h4 className="text-base font-medium">
                Over a decade of self-taught writing
              </h4>
            </div>

          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[.2em] mb-4"
              style=${{color:"var(--mute)"}}>
              Areas of practice
            </p>

            <div className="grid grid-cols-2 gap-3">
              ${[
                "Critical Care",
                "Screenwriting",
                "Creative Writing",
                "Story Development"
              ].map(item => html`
                <div className="rounded-xl p-3 min-h-[72px] flex items-center text-sm"
                  style=${glass}>
                  ${item}
                </div>
              `)}
            </div>
          </div>
        </div>
      </div>

      <!-- Awards and recognition -->
      <div className="mt-16 pt-7 border-t"
        style=${{borderColor:"var(--line)"}}>

        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-[10px] uppercase tracking-[.25em]"
              style=${{color:"var(--mute)"}}>
              Recognition
            </p>
            <h3 className="text-2xl md:text-3xl tracking-[-.035em] mt-2">
              Awards & nominations
            </h3>
          </div>

          <span className="text-[10px] uppercase tracking-[.2em]"
            style=${{color:"var(--mute)"}}>
            2016 — Present
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          ${awards.map((award,index) => html`
            <div key=${index}
              className="rounded-xl p-5 flex gap-4 items-start"
              style=${glass}>

              <span className="text-xs pt-1 tabular-nums"
                style=${{color:"var(--mute)"}}>
                ${award.year}
              </span>

              <div className="min-w-0">
                <h4 className="text-sm font-medium">
                  ${award.title}
                </h4>
                <p className="text-xs leading-relaxed mt-1"
                  style=${{color:"var(--ink2)"}}>
                  ${award.recognition}
                </p>
              </div>

            </div>
          `)}
        </div>
      </div>

    </section>
  `;
}
