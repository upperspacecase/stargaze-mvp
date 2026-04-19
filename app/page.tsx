import DemoPlayer from "./DemoPlayer";

const SITES = [
  "NORTHUMBERLAND",
  "EXMOOR",
  "SOUTH DOWNS",
  "BRECON BEACONS",
  "GALLOWAY FOREST",
  "BODMIN MOOR",
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 min-h-screen bg-[#0A0E27] text-[#F2EAD3]">
      <main className="flex flex-col gap-24 md:gap-32 w-full max-w-5xl mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-10">
        {/* 1. HERO */}
        <section className="flex flex-col items-start gap-6 md:gap-8">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05] max-w-3xl">
            An email when the sky&apos;s actually worth driving to.
          </h1>
          <p className="text-base md:text-lg text-[#F2EAD3]/70 max-w-2xl leading-relaxed">
            Met Office cloud cover, moon phase, humidity, and your nearest
            Bortle-2 site — combined into one score. We only email when
            tonight or tomorrow hits 8+/10.
          </p>

          {/* TODO: Replace TODO_FORMSPREE_ID with the real Formspree form ID before launch. */}
          <form
            action="https://formspree.io/f/TODO_FORMSPREE_ID"
            method="POST"
            className="w-full max-w-2xl flex flex-col sm:flex-row items-stretch gap-2 p-2 rounded-2xl bg-[#0F1534] border border-[#F2EAD3]/10"
          >
            <input
              type="text"
              name="postcode"
              required
              placeholder="Your postcode"
              aria-label="Postcode"
              autoComplete="postal-code"
              className="flex-1 min-w-0 bg-transparent px-4 py-3 text-base text-[#F2EAD3] placeholder-[#F2EAD3]/40 outline-none focus:ring-2 focus:ring-[#E8B54A]/40 rounded-xl"
            />
            <input
              type="email"
              name="email"
              required
              placeholder="Your email"
              aria-label="Email address"
              autoComplete="email"
              className="flex-1 min-w-0 bg-transparent px-4 py-3 text-base text-[#F2EAD3] placeholder-[#F2EAD3]/40 outline-none focus:ring-2 focus:ring-[#E8B54A]/40 rounded-xl"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-[#E8B54A] text-[#0A0E27] font-semibold px-6 py-3 hover:brightness-110 active:brightness-95 transition"
            >
              Alert me
            </button>
          </form>
          <p className="text-sm text-[#F2EAD3]/40">
            Free while in beta. No daily emails. Unsubscribe any time.
          </p>
        </section>

        {/* 2. REMOTION DEMO */}
        <section className="w-full">
          <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden border border-[#F2EAD3]/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <DemoPlayer />
          </div>
        </section>

        {/* 3. LOGO STRIP */}
        <section className="flex flex-col items-center gap-6">
          <p className="text-xs md:text-sm tracking-[0.3em] uppercase text-[#F2EAD3]/50">
            Members watch from
          </p>
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-4 items-center justify-items-center">
            {SITES.map((name) => (
              <SiteLogo key={name} name={name} />
            ))}
          </div>
        </section>
      </main>

      {/* 4. FOOTER */}
      <footer className="mt-auto border-t border-[#F2EAD3]/10">
        <div className="max-w-5xl mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#F2EAD3]/60">
          <a href="#" className="hover:text-[#F2EAD3]">Privacy</a>
          <span className="text-[#F2EAD3]/20">·</span>
          <a href="#" className="hover:text-[#F2EAD3]">Scoring</a>
          <span className="text-[#F2EAD3]/20">·</span>
          <a href="#" className="hover:text-[#F2EAD3]">Sites</a>
          <span className="text-[#F2EAD3]/20">·</span>
          <a href="#" className="hover:text-[#F2EAD3]">Contact</a>
          <span className="text-[#F2EAD3]/20">·</span>
          <a href="#" className="hover:text-[#F2EAD3]">@stargazeuk</a>
        </div>
      </footer>
    </div>
  );
}

function SiteLogo({ name }: { name: string }) {
  return (
    <svg
      viewBox="0 0 240 40"
      width="100%"
      height="28"
      role="img"
      aria-label={name}
      style={{ maxWidth: 180 }}
    >
      <text
        x="120"
        y="26"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontWeight={600}
        fontSize="14"
        letterSpacing="2.4"
        fill="#F2EAD3"
        opacity="0.55"
      >
        {name}
      </text>
    </svg>
  );
}
