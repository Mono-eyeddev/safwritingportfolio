
function Signature(){
  return html`
    <section className="signature-section dark-s relative isolate flex min-h-[85vh] items-center overflow-hidden bg-[#0d0d0d] px-6 py-32 text-[#f4f1ea] md:px-10 md:py-48">

      <!-- Ambient background -->
      <div className="signature-glow signature-glow-one" aria-hidden="true"></div>
      <div className="signature-glow signature-glow-two" aria-hidden="true"></div>
      <div className="signature-orbit" aria-hidden="true">
        <div className="signature-orbit-inner"></div>
      </div>

      <!-- Grid texture -->
      <div className="signature-grid" aria-hidden="true"></div>

      <!-- Content -->
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-px w-10 bg-[#c58b57]/70"></span>
          <span className="text-[10px] uppercase tracking-[.3em] text-white/45">
            A personal signature
          </span>
        </div>

        <${ScrollWords}
          className="display signature-words"
          text="Words are my medium. Stories are my language. Meaning is my purpose."
        />

        <div className="mt-12 flex items-center gap-3">
          <span className="h-1 w-1 rounded-full bg-[#c58b57]"></span>
          <span className="text-[10px] uppercase tracking-[.25em] text-white/40">
            Safina Iqbal · Writer & Storyteller
          </span>
        </div>
      </div>

      <style>${`
        .signature-section {
          isolation: isolate;
          background:
            radial-gradient(ellipse at 50% 50%, #171411 0%, #0d0d0d 72%);
        }

        .signature-words {
          position: relative;
          z-index: 2;
          max-width: 1050px;
        }

        .dark-s p.display.signature-words {
          font-size: clamp(2.6rem, 8vw, 7rem);
          line-height: .99;
          letter-spacing: -.055em;
        }

        .signature-glow {
          position: absolute;
          pointer-events: none;
          border-radius: 50%;
          filter: blur(90px);
          will-change: transform;
        }

        .signature-glow-one {
          width: 38rem;
          height: 38rem;
          top: -20%;
          right: -12%;
          background: rgba(174, 112, 62, .16);
          animation: signatureFloatOne 17s ease-in-out infinite alternate;
        }

        .signature-glow-two {
          width: 32rem;
          height: 32rem;
          bottom: -35%;
          left: -10%;
          background: rgba(215, 197, 169, .09);
          animation: signatureFloatTwo 21s ease-in-out infinite alternate;
        }

        .signature-orbit {
          position: absolute;
          width: min(75vw, 850px);
          aspect-ratio: 1;
          border: 1px solid rgba(244,241,234,.055);
          border-radius: 50%;
          top: 50%;
          left: 70%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: signatureRotate 55s linear infinite;
        }

        .signature-orbit::before,
        .signature-orbit::after,
        .signature-orbit-inner {
          content: "";
          position: absolute;
          border: 1px solid rgba(197,139,87,.12);
          border-radius: 50%;
          inset: 12%;
        }

        .signature-orbit::after {
          inset: 25%;
          border-color: rgba(244,241,234,.07);
        }

        .signature-orbit-inner {
          inset: 38%;
          border-color: rgba(197,139,87,.16);
        }

        .signature-grid {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: .13;
          background-image:
            linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px);
          background-size: 75px 75px;
          mask-image: linear-gradient(to bottom, transparent, black 25%, black 75%, transparent);
        }

        @keyframes signatureFloatOne {
          0% { transform: translate3d(0,0,0) scale(1); }
          100% { transform: translate3d(-100px,80px,0) scale(1.2); }
        }

        @keyframes signatureFloatTwo {
          0% { transform: translate3d(0,0,0) scale(1); }
          100% { transform: translate3d(120px,-70px,0) scale(1.25); }
        }

        @keyframes signatureRotate {
          from { transform: translate(-50%,-50%) rotate(0deg); }
          to { transform: translate(-50%,-50%) rotate(360deg); }
        }

        @media (prefers-reduced-motion: reduce) {
          .signature-glow,
          .signature-orbit {
            animation: none !important;
          }
        }

        @media (max-width: 640px) {
          .signature-orbit {
            width: 110vw;
            left: 85%;
          }

          .signature-glow {
            filter: blur(65px);
          }

          .signature-grid {
            background-size: 50px 50px;
          }
        }
      `}</style>
    </section>
  `;
}
