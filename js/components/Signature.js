
function Signature(){
  return html`
    <section className="signature-section dark-s relative isolate overflow-hidden bg-[#0d0d0d] px-6 py-16 text-[#f4f1ea] md:px-10 md:py-20">

      <!-- Pattern background -->
      <div className="signature-pattern" aria-hidden="true"></div>
      <div className="signature-pattern-shine" aria-hidden="true"></div>
      <div className="signature-vignette" aria-hidden="true"></div>

      <div className="relative z-10 mx-auto max-w-6xl">

        <div className="mb-6 flex items-center gap-3">
          <span className="h-px w-7 bg-[#c58b57]"></span>
          <span className="text-[9px] uppercase tracking-[.28em] text-white/50">
            A personal signature
          </span>
        </div>

        <${ScrollWords}
          className="display signature-words"
          text="Words are my medium. Stories are my language. Meaning is my purpose."
        />

        <div className="mt-7 flex items-center gap-3">
          <span className="text-[9px] uppercase tracking-[.22em] text-white/40">
            Safina Iqbal
          </span>
          <span className="h-px w-8 bg-white/20"></span>
          <span className="text-[9px] uppercase tracking-[.22em] text-white/40">
            Writer & Storyteller
          </span>
        </div>

      </div>

      <style>${`
        .signature-section {
          min-height: 0;
          background: #0d0d0d;
        }

        .signature-words {
          max-width: 850px;
        }

        .dark-s p.display.signature-words {
          font-size: clamp(1.8rem, 4.5vw, 4rem);
          line-height: 1.12;
          letter-spacing: -.045em;
        }

        /* Repeating geometric diamond pattern */
        .signature-pattern {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .2;
          background-image:
            linear-gradient(45deg, transparent 46%, rgba(244,241,234,.16) 49%, transparent 52%),
            linear-gradient(-45deg, transparent 46%, rgba(244,241,234,.16) 49%, transparent 52%);
          background-size: 42px 42px;
          animation: patternDrift 35s linear infinite;
          mask-image: linear-gradient(90deg, transparent, black 25%, black 75%, transparent);
        }

        /* Soft moving highlight */
        .signature-pattern-shine {
          position: absolute;
          inset: -100% -40%;
          pointer-events: none;
          background: linear-gradient(
            110deg,
            transparent 40%,
            rgba(197,139,87,.08) 50%,
            transparent 60%
          );
          animation: patternShine 12s ease-in-out infinite;
        }

        /* Keep edges subtle */
        .signature-vignette {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background:
            linear-gradient(90deg, rgba(13,13,13,.55), transparent 35%, transparent 70%, rgba(13,13,13,.55)),
            linear-gradient(0deg, #0d0d0d 0%, transparent 30%, transparent 70%, #0d0d0d 100%);
        }

        @keyframes patternDrift {
          from { background-position: 0 0; }
          to { background-position: 84px 84px; }
        }

        @keyframes patternShine {
          0%, 100% { transform: translateX(-20%); opacity: 0; }
          40%, 60% { opacity: 1; }
          50% { transform: translateX(20%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .signature-pattern,
          .signature-pattern-shine {
            animation: none !important;
          }
        }

        @media (max-width: 640px) {
          .signature-pattern {
            background-size: 30px 30px;
          }
        }
      `}</style>
    </section>
  `;
}
