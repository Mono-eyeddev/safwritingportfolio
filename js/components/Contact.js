
function Contact(){
 const [st,setSt]=useState('idle');
 const [f,setF]=useState({name:'',email:'',msg:''});

 const submit=e=>{
  e.preventDefault();

  if(
   !f.name.trim()||
   !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())||
   f.msg.trim().length<10
  ){
   setSt('error');
   return;
  }

  const subject='Project enquiry from '+f.name.trim();

  const body=
   'Hello Safina,\n\n'+
   f.msg.trim()+
   '\n\nRegards,\n'+
   f.name.trim()+
   '\n'+f.email.trim();

  const mailto=
   'mailto:'+EMAIL+
   '?subject='+encodeURIComponent(subject)+
   '&body='+encodeURIComponent(body);

  setSt('opening');

  window.location.href=mailto;

  setTimeout(()=>setSt('ready'),1000);
 };

 const fld='w-full border-b bg-transparent py-3 text-lg placeholder-white/40 outline-none transition-colors focus:border-white';

 return html`
 <section id="contact" className="dark-s bg-[#0d0d0d] px-6 py-28 text-[#f4f1ea] md:px-10">
  <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">

   <div>
    <${H} className="display text-5xl md:text-7xl">
     Every great story begins with a conversation.
    <//>

    <p className="serif mt-8 max-w-md text-2xl text-[#d8d3c8]">
     Have an idea, a project, or a story worth telling? I’d love to hear about it.
    </p>

    <ul className="mt-10 space-y-3 text-[15px]">
     <li>
      <a className="inline-flex items-center gap-3 hover:underline" href=${'mailto:'+EMAIL}>
       <${Icon} d=${I.mail}/>${EMAIL}
      </a>
     </li>

     <li>
      <a className="inline-flex items-center gap-3 hover:underline" href="tel:+254735450235">
       <${Icon} d=${I.phone}/>${PHONE}
      </a>
     </li>

     <li>
      <a className="inline-flex items-center gap-3 hover:underline" href="https://www.youtube.com/watch?v=e8j4MpXuUIw" target="_blank" rel="noopener noreferrer">
       <${Icon} d=${I.yt}/>Watch Frontliner on YouTube
      </a>
     </li>
    </ul>
   </div>

   <form onSubmit=${submit} noValidate className="space-y-6" aria-label="Contact form">

    <div>
     <label htmlFor="n" className="text-sm text-[#bdb8ad]">Your name</label>
     <input
      id="n"
      name="name"
      type="text"
      className=${fld}
      style=${{borderColor:'rgba(255,255,255,.25)'}}
      placeholder="Your full name"
      value=${f.name}
      onChange=${e=>{setF({...f,name:e.target.value});setSt('idle')}}
      autoComplete="name"
      required
     />
    </div>

    <div>
     <label htmlFor="e" className="text-sm text-[#bdb8ad]">Your email</label>
     <input
      id="e"
      name="email"
      type="email"
      className=${fld}
      style=${{borderColor:'rgba(255,255,255,.25)'}}
      placeholder="you@example.com"
      value=${f.email}
      onChange=${e=>{setF({...f,email:e.target.value});setSt('idle')}}
      autoComplete="email"
      required
     />
    </div>

    <div>
     <label htmlFor="m" className="text-sm text-[#bdb8ad]">Tell me about your story</label>
     <textarea
      id="m"
      name="message"
      rows="4"
      className=${fld}
      style=${{borderColor:'rgba(255,255,255,.25)'}}
      placeholder="Tell me a little about your project..."
      value=${f.msg}
      onChange=${e=>{setF({...f,msg:e.target.value});setSt('idle')}}
      required
     ></textarea>
    </div>

    <button
     type="submit"
     className="rounded-full bg-[#f4f1ea] px-7 py-3 text-sm font-medium text-[#0d0d0d] transition-opacity hover:opacity-85"
    >
     ${st==='opening'?'Opening email...':'Send message'}
    </button>

    <p role="status" aria-live="polite" className="min-h-[1.5rem] text-sm text-[#d8d3c8]">
     ${st==='error'
      ?'Please enter your name, a valid email and a message of at least 10 characters.'
      :st==='opening'
      ?'Preparing your email...'
      :st==='ready'
      ?'Your email app should have opened. Review your message and press Send.'
      :''}
    </p>

   </form>
  </div>
 </section>
 `;
}
