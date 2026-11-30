function Footer({onGo}){
 return html`<footer className="dark-s bg-[#0d0d0d] px-6 pb-10 pt-6 text-sm text-[#a8a398] md:px-10"><div className="mx-auto max-w-6xl border-t pt-8" style=${{borderColor:'rgba(255,255,255,.12)'}}>
  <div className="flex flex-col justify-between gap-6 md:flex-row"><div><div className="serif text-2xl text-[#f4f1ea]">${NAME}</div><p className="mt-1">Screenwriter, storyteller, registered nurse.</p></div>
   <ul className="flex flex-wrap gap-x-6 gap-y-2">${nav.map(([l,id])=>html`<li key=${id}><a href=${'#'+id} onClick=${e=>{e.preventDefault();onGo(id)}} className="hover:text-white">${l}</a></li>`)}</ul></div>
  <p className="mt-8">© ${new Date().getFullYear()} ${NAME}. All rights reserved.</p></div></footer>`;
}

