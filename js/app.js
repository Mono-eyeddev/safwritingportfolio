
/* ---------- app ---------- */
function App() {
  const [story, setStory] = useState(null);
  const [pre, setPre] = useState(!reduce);

  useEffect(() => {
    const t = setTimeout(() => setPre(false), 3300);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id) => {
    const e = document.getElementById(id);

    if (e) {
      e.scrollIntoView({
        behavior: reduce ? "auto" : "smooth"
      });
    }

    history.replaceState(
      null,
      "",
      id === "home" ? location.pathname : "#" + id
    );
  };

  const route = () => {
    const h = decodeURIComponent(location.hash.slice(1));

    const selectedStory = stories.find((s) => s.id === h);

    if (selectedStory) {
      setStory(selectedStory.id);
    } else {
      setStory(null);

      if (h) {
        setTimeout(() => {
          document.getElementById(h)?.scrollIntoView({
            behavior: reduce ? "auto" : "smooth"
          });
        }, 30);
      }
    }
  };

  useEffect(() => {
    route();

    window.addEventListener("hashchange", route);

    return () => {
      window.removeEventListener("hashchange", route);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = story ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [story]);

  const open = (id) => {
    if (!stories.some((s) => s.id === id)) return;

    if (location.hash === "#" + id) {
      setStory(id);
    } else {
      location.hash = id;
    }
  };

  const close = () => {
    setStory(null);

    history.replaceState(null, "", location.pathname + "#writing");

    setTimeout(() => {
      document.getElementById("writing")?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth"
      });
    }, 30);
  };

  return html`
    <${React.Fragment}>
      <a
        href="#writing"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[var(--bg)] focus:p-3"
      >
        Skip to writing
      </a>

      ${pre && html`
        <div className="pre" aria-hidden="true">
          <span
            className="display"
            style=${{ fontSize: "clamp(2.6rem,8vw,6rem)" }}
          >
            Safina Iqbal
          </span>
        </div>
      `}

      <${Nav} onGo=${scrollTo}/>

      <main>
        <${Hero} onGo=${scrollTo}/>
        <${Marquee}/>
        <${Signature}/>
        <${About}/>
        <${Philosophy}/>
        <${Writing} onOpen=${open}/>
        <${Experience}/>
        <${Pubs}/>
        <${Services}/>
        <${Testimonials}/>
        <${Contact}/>
      </main>

      <${Footer} onGo=${scrollTo}/>
      <${ScrollTop}/>

      <${Presence}>
        ${story && html`
          <${Reader}
            key=${story}
            id=${story}
            onClose=${close}
            onOpen=${open}
          />
        `}
      <//>
    <//>
  `;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  html`<${App}/>`
);
