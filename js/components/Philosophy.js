
function Philosophy(){
  return html`
    <section
      className="dark-s relative flex min-h-[75vh] items-center overflow-hidden bg-[#0d0d0d] px-6 py-24 text-[#f4f1ea] md:px-10 md:py-28"
    >
      ${IMAGES.philosophyBackdrop && html`
        <img
          src=${IMAGES.philosophyBackdrop}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
      `}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style=${{
          background:'radial-gradient(60% 55% at 72% 35%, rgba(244,241,234,.13), transparent 70%), linear-gradient(90deg, rgba(13,13,13,.92), rgba(13,13,13,.45))'
        }}
      ></div>

      <${Reveal} className="relative mx-auto w-full max-w-6xl">
        <p className="mb-8 text-[10px] uppercase tracking-[.3em] text-white/50">
          A philosophy on storytelling
        </p>

        <blockquote
          className="display max-w-5xl"
          style=${{
            fontSize:'clamp(2.8rem,8.5vw,8rem)',
            lineHeight:'.98',
            letterSpacing:'-.055em'
          }}
        >
          Great writing doesn’t simply communicate.
          <span className="text-white/45"> It makes people feel something.</span>
        </blockquote>

        <div className="mt-12 flex items-center gap-4">
          <span className="h-px w-12 bg-white/40"></span>
          <span className="text-[10px] uppercase tracking-[.25em] text-white/50">
            Safina Iqbal · Writer & Storyteller
          </span>
        </div>
      <//>
    </section>
  `;
}
