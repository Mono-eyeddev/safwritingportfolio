function Philosophy(){
 return html`<section className="dark-s relative flex min-h-screen items-center overflow-hidden bg-[#0d0d0d] px-6 py-28 text-[#f4f1ea] md:px-10">
  ${IMAGES.philosophyBackdrop&&html`<img src=${IMAGES.philosophyBackdrop} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30"/>`}<div aria-hidden="true" className="absolute inset-0" style=${{background:'radial-gradient(60% 50% at 70% 30%,rgba(244,241,234,.12),transparent 70%)'}}></div>
  <${Reveal} className="relative mx-auto max-w-6xl"><blockquote className="display" style=${{fontSize:'clamp(2.8rem,8.5vw,8rem)'}}>Great writing doesn’t simply communicate. It makes people feel something.</blockquote><//></section>`;
}
