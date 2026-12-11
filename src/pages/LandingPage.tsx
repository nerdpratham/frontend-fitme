import React from "react";
import Header from "../components/Header";
import { CountUp, GlowCard, LiveTimer, Reveal, ScrollProgress, Tilt } from "../components/Motion";
import { useHeroEffects } from "../hooks/useImmersive";

interface LandingPageProps {
  onSignupClick?: () => void;
  onGetStartedClick?: () => void;
  onGoToNutrition?: () => void;
  onGoToWorkouts?: () => void;
}

const ArrowUpRight: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="12" x2="12" y2="4" />
    <polyline points="5 4 12 4 12 11" />
  </svg>
);

const LandingPage: React.FC<LandingPageProps> = ({
  onSignupClick,
  onGoToWorkouts,
}) => {
  const [heroRef, onHeroMove] = useHeroEffects<HTMLDivElement>();
  return (
    <div id="top" className="overflow-x-hidden bg-black font-sans">
      <ScrollProgress />
      <main>

      {/* ══════════════════════════════════════
          HERO — rounded card, image.png background
      ══════════════════════════════════════ */}
      <section aria-labelledby="hero-title" className="px-3 pb-3 pt-3 sm:px-5 sm:pt-5">
        <div
          ref={heroRef}
          onMouseMove={onHeroMove}
          className="relative mx-auto min-h-[92vh] w-full max-w-[1400px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)]"
        >
          {/* Background photo */}
          <img
            src="/image.png"
            alt="Athlete training in a home gym with FitMe AI coaching"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full scale-[1.12] object-cover will-change-transform"
            style={{ transform: "translate3d(0, var(--py, 0px), 0) scale(1.12)" }}
          />
          {/* Left-to-right dark overlay for legible text, photo stays visible on the right */}
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(6,7,9,0.94)_0%,rgba(6,7,9,0.80)_30%,rgba(6,7,9,0.40)_58%,rgba(6,7,9,0.12)_100%)]" />
          {/* Bottom fade so the stats row stays readable */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 to-transparent" />
          {/* Cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(520px circle at var(--mx, 70%) var(--my, 40%), rgba(127,168,255,0.16), transparent 60%)" }}
          />
          {/* Drifting glow orbs */}
          <div aria-hidden="true" className="drift pointer-events-none absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-[#2f6fed]/25 blur-[100px]" />
          <div aria-hidden="true" className="drift pointer-events-none absolute bottom-10 right-1/3 h-56 w-56 rounded-full bg-[#7fa8ff]/15 blur-[90px]" style={{ animationDelay: "-6s" }} />
          {/* Film grain / vignette */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_160px_rgba(0,0,0,0.55)]" />

          <Header onSignupClick={onSignupClick} buttonLabel="Sign Up" />

          <div className="relative z-10 flex min-h-[92vh] w-full max-w-6xl flex-col px-6 pb-10 pt-4 sm:px-10">
            <div className="mt-12 max-w-xl sm:mt-16">
              <span className="rise inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7fa8ff] backdrop-blur-sm">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="pulse-ring absolute inset-0 rounded-full bg-[#7fa8ff]" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" />
                </span>
                Next-Gen Fitness
              </span>

              <h1 id="hero-title" className="rise mt-5 text-[2.75rem] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.2rem]" style={{ animationDelay: "120ms" }}>
                AI-Powered
                <br />
                <span className="bg-gradient-to-r from-white via-[#cfe0ff] to-[#7fa8ff] bg-clip-text text-transparent">
                  Precision Fitness
                </span>
              </h1>

              <p className="rise mt-5 max-w-md text-sm leading-6 text-white/55 sm:text-base" style={{ animationDelay: "240ms" }}>
                Experience the future of fitness with FitMe's intelligent AI
                coaching system — adaptive workouts, smarter nutrition and
                deeper recovery in one app.
              </p>

              <div className="rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: "360ms" }}>
                <button
                  type="button"
                  onClick={onSignupClick}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2f6fed] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(47,111,237,0.4)] transition-colors duration-200 hover:-translate-y-0.5 hover:bg-[#3f7cff]"
                >
                  Get Started
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onGoToWorkouts}
                  className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
                >
                  Explore Workouts
                </button>
              </div>
            </div>

            {/* Stats row */}
            <div className="rise mt-auto grid grid-cols-3 gap-6 pt-16 sm:max-w-lg" style={{ animationDelay: "520ms" }}>
              {[
                { end: 50, decimals: 0, suffix: "K+", label: "Active members" },
                { end: 32, decimals: 0, suffix: "%", label: "Faster results" },
                { end: 4.9, decimals: 1, suffix: "/5", label: "Average app rating" },
              ].map(({ end, decimals, suffix, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    <CountUp end={end} decimals={decimals} suffix={suffix} />
                  </div>
                  <div className="mt-1 text-xs text-white/45">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll cue */}
          <a
            href="#companion"
            aria-label="Scroll to learn more"
            className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-white/40 transition-colors hover:text-white sm:flex"
          >
            Scroll
            <span className="relative h-9 w-px overflow-hidden bg-white/15">
              <span className="absolute inset-x-0 top-0 h-3 animate-bounce bg-[#7fa8ff]" />
            </span>
          </a>

          {/* Watermark */}
          <div className="pointer-events-none absolute bottom-6 right-8 hidden text-xs font-bold tracking-[0.2em] text-white/25 sm:block">
            FITME
          </div>
        </div>
      </section>

      {/* ── DISCIPLINES MARQUEE (keyword-rich, decorative duplicate hidden from AT) ── */}
      <section aria-label="Training disciplines" className="marquee overflow-hidden border-y border-white/[0.06] bg-black py-5">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
          {[0, 1].map((dup) => (
            <ul key={dup} aria-hidden={dup === 1} className="flex gap-12">
              {["Yoga", "Weight Training", "Resistance Training", "Hyrox", "Endurance Training", "Combined Fitness", "Caloric Deficit", "Body Recomposition", "Recovery & HRV"].map((t) => (
                <li key={t} className="flex items-center gap-12 text-sm font-semibold uppercase tracking-[0.2em] text-white/35">
                  {t}
                  <span className="h-1 w-1 rounded-full bg-[#7fa8ff]/60" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          AI COMPANION + PHONE MOCKUP
      ══════════════════════════════════════ */}
      <section id="companion" aria-labelledby="companion-title" className="relative overflow-hidden bg-black px-4 pb-0 pt-20 sm:px-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,rgba(47,111,237,0.22)_0%,transparent_70%)]" />

        <Reveal className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.25)] bg-[rgba(127,168,255,0.08)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
            AI Wellness Companion
          </span>
          <h2 id="companion-title" className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-snug tracking-[-0.03em] text-white sm:text-4xl">
            FitMe combines the precision of a tracker with the intuition of a
            coach — helping you move better, eat smarter, and rest deeper.
          </h2>
        </Reveal>

        {/* Phone mockup */}
        <Reveal delay={150} className="relative mt-12 flex justify-center pb-0">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-[#2f6fed]/30 blur-[100px]" />
          <Tilt className="float relative z-10">
          <div className="relative w-[270px] overflow-hidden rounded-[38px] border border-white/10 bg-[#111114] shadow-[0_40px_100px_rgba(0,0,0,0.7)]">
            <div className="flex items-center justify-between px-6 pt-4 pb-1">
              <span className="text-[10px] font-medium text-white/40">9:41</span>
              <div className="h-[18px] w-[72px] rounded-full bg-black" />
              <div className="flex gap-1">
                <div className="h-2 w-3 rounded-sm bg-white/25" />
                <div className="h-2 w-2 rounded-full bg-white/25" />
              </div>
            </div>
            <div className="px-5 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-widest text-white/35">
              Current State
            </div>
            <div className="flex justify-center py-4">
              <div className="relative flex h-[86px] w-[86px] items-center justify-center">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 86 86">
                  <circle cx="43" cy="43" r="36" fill="none" stroke="rgba(127,168,255,0.14)" strokeWidth="7" />
                  <circle cx="43" cy="43" r="36" fill="none" stroke="#7fa8ff" strokeWidth="7"
                    pathLength={1} strokeLinecap="round" className="draw draw-ring" />
                </svg>
                <span className="text-[26px] font-bold text-white"><CountUp end={75} /></span>
              </div>
            </div>
            <div className="space-y-3 px-5 pb-2">
              {[
                { label: "Steps", value: "220", pct: "62%" },
                { label: "Calories", value: "40", pct: "38%" },
                { label: "HRV Score", value: "1.38", pct: "78%" },
              ].map(({ label, value, pct }) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between text-[10px]">
                    <span className="text-white/40">{label}</span>
                    <span className="text-white/70">{value}</span>
                  </div>
                  <div className="h-[5px] rounded-full bg-white/[0.07]">
                    <div className="grow-x h-[5px] rounded-full bg-[#7fa8ff]" style={{ width: pct }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mx-4 my-4 rounded-2xl bg-[rgba(127,168,255,0.09)] p-3">
              <div className="text-[9px] uppercase tracking-widest text-white/30">AI Insight</div>
              <div className="mt-0.5 text-[11px] leading-4 text-white/75">
                Your HRV looks great — ready for a strong session today.
              </div>
            </div>
          </div>
          </Tilt>
        </Reveal>
      </section>

      {/* ══════════════════════════════════════
          DARK SECTIONS
      ══════════════════════════════════════ */}
      <div className="bg-black">

        {/* ── ACTIVITY TRACKER ── */}
        <section aria-labelledby="tracker-title" className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <h2 id="tracker-title" className="sr-only">Real-time activity tracking: steps, pace and heart rate</h2>
          <GlowCard className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-6 sm:p-10">
            <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
            <div aria-hidden="true" className="drift pointer-events-none absolute -top-32 left-1/4 h-72 w-96 rounded-full bg-[#2f6fed]/20 blur-[100px]" />

            <div className="relative grid gap-8 lg:grid-cols-5">
              {/* Left: live session */}
              <div className="lg:col-span-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#7fa8ff]/25 bg-[#7fa8ff]/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7fa8ff]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="pulse-ring absolute inset-0 rounded-full bg-[#7fa8ff]" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" />
                    </span>
                    Live session
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-white/30">Morning Run</span>
                </div>

                <div className="mt-6">
                  <LiveTimer
                    startMs={(40 * 60 + 28) * 1000 + 20}
                    className="bg-gradient-to-b from-white to-white/60 bg-clip-text font-mono text-6xl font-bold tracking-[-0.04em] text-transparent sm:text-7xl"
                  />
                  <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/30">Total Duration</div>
                </div>

                {/* Chart */}
                <div className="mt-8">
                  <svg viewBox="0 0 600 200" className="h-auto w-full overflow-visible" fill="none" role="img" aria-label="Heart rate over the session, rising steadily">
                    <defs>
                      <linearGradient id="trk-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7fa8ff" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#7fa8ff" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="trk-stroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#2f6fed" />
                        <stop offset="100%" stopColor="#a8c4ff" />
                      </linearGradient>
                    </defs>
                    {[40, 90, 140, 190].map((y) => (
                      <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
                    ))}
                    <path
                      className="fade-late"
                      d="M0 150 C40 150 60 100 100 96 C140 92 160 134 210 116 C260 98 280 54 330 62 C380 70 400 108 450 90 C500 72 530 38 580 32 L580 200 L0 200 Z"
                      fill="url(#trk-fill)"
                    />
                    <path
                      pathLength={1}
                      className="draw"
                      d="M0 150 C40 150 60 100 100 96 C140 92 160 134 210 116 C260 98 280 54 330 62 C380 70 400 108 450 90 C500 72 530 38 580 32"
                      stroke="url(#trk-stroke)" strokeWidth="3" strokeLinecap="round"
                      style={{ filter: "drop-shadow(0 0 8px rgba(127,168,255,0.6))" }}
                    />
                    <g className="fade-late">
                      <line x1="580" x2="580" y1="32" y2="200" stroke="rgba(127,168,255,0.35)" strokeDasharray="3 4" />
                      <circle cx="580" cy="32" r="14" fill="rgba(127,168,255,0.18)">
                        <animate attributeName="r" values="8;18;8" dur="2.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="1;0.2;1" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                      <circle cx="580" cy="32" r="5" fill="#7fa8ff" />
                    </g>
                  </svg>
                  <div className="mt-2 flex justify-between text-[10px] uppercase tracking-wider text-white/25">
                    {["0m", "10m", "20m", "30m", "40m"].map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              </div>

              {/* Right: stat tiles */}
              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1 lg:content-center">
                {[
                  { label: "Steps", node: <CountUp end={220} />, spark: "0,20 10,16 20,18 30,10 40,13 50,6 60,8", icon: <path d="M13 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM7 21l3-7-2-3 3-4 3 2 3 1M10 14l3 2 1 5" /> },
                  { label: "Pace /km", node: <span>1:38</span>, spark: "0,8 10,10 20,6 30,12 40,9 50,14 60,11", icon: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></> },
                  { label: "Avg BPM", node: <CountUp end={108} />, spark: "0,16 10,14 20,17 30,9 40,12 50,5 60,7", icon: <path d="M3 12h4l2-6 4 12 2-6h6" /> },
                ].map(({ label, node, spark, icon }) => (
                  <div key={label} className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-4 backdrop-blur-sm transition-colors duration-300 hover:border-[#7fa8ff]/25 hover:bg-[#7fa8ff]/[0.05]">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7fa8ff]/20 bg-[#7fa8ff]/[0.08] text-[#7fa8ff]">
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-2xl font-bold leading-none text-white">{node}</div>
                      <div className="mt-1.5 text-[10px] uppercase tracking-wider text-white/35">{label}</div>
                    </div>
                    <svg className="hidden h-6 w-16 sm:block lg:block" viewBox="0 0 60 24" fill="none" aria-hidden="true">
                      <polyline points={spark} pathLength={1} className="draw" stroke="#7fa8ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </GlowCard>
        </section>

        {/* ── FITNESS THAT UNDERSTANDS YOU ── */}
        <section id="features" aria-labelledby="features-title" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <Reveal className="mb-3 text-center">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              Smart Training
            </span>
          </Reveal>
          <h2 id="features-title" className="text-center text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
            Fitness That Understands You
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-7 text-white/40">
            Connect your devices, trackers, and goals — FitMe adapts to your
            body's real signals every day.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                title: "AI that Listens",
                desc: "Natural conversation to log workouts, meals, mood, and symptoms — no tapping required.",
                fig: (
                  <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#0a0d14]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#7fa8ff]/20 bg-[#7fa8ff]/[0.06]">
                        <svg className="h-7 w-7 text-[#7fa8ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-6 0V5a3 3 0 0 1 3-3z" />
                          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                          <line x1="12" y1="19" x2="12" y2="23" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-4 inset-x-0 flex items-end justify-center gap-[3px]">
                      {[4, 8, 14, 10, 18, 24, 16, 10, 20, 14, 8, 12, 6].map((h, i) => (
                        <div key={i} className="wave-bar w-[3px] rounded-full bg-[#7fa8ff]/40" style={{ height: `${h}px`, animationDelay: `${i * 90}ms` }} />
                      ))}
                    </div>
                  </div>
                ),
              },
              {
                title: "Balance Over Burnout",
                desc: "Adaptive plans that scale with your energy, stress, and recovery — not just your calendar.",
                fig: (
                  <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#0a0d14]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#7fa8ff]/20 bg-[#7fa8ff]/[0.06]">
                        <svg className="h-7 w-7 text-[#7fa8ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="12" y1="2" x2="12" y2="6" />
                          <line x1="12" y1="18" x2="12" y2="22" />
                          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
                          <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                          <circle cx="12" cy="12" r="4" />
                        </svg>
                      </div>
                    </div>
                    <svg className="absolute bottom-3 inset-x-0 mx-auto" width="140" height="28" viewBox="0 0 140 28" fill="none">
                      <path d="M10 24 Q70 4 130 24" stroke="rgba(127,168,255,0.28)" strokeWidth="1.5" strokeLinecap="round" />
                      <circle cx="70" cy="10" r="3" fill="#7fa8ff" fillOpacity="0.6" />
                    </svg>
                  </div>
                ),
              },
              {
                title: "Effortless Connection",
                desc: "Syncs with Apple Health, Garmin, Whoop and more so your fitness data is always complete.",
                fig: (
                  <div className="relative h-36 w-full overflow-hidden rounded-xl bg-[#0a0d14]">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#7fa8ff]/20 bg-[#7fa8ff]/[0.06]">
                        <svg className="h-7 w-7 text-[#7fa8ff]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
                          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
                          <line x1="6" y1="1" x2="6" y2="4" />
                          <line x1="10" y1="1" x2="10" y2="4" />
                          <line x1="14" y1="1" x2="14" y2="4" />
                        </svg>
                      </div>
                    </div>
                    <div className="absolute bottom-4 inset-x-0 flex justify-center gap-6">
                      {["W", "G", "A"].map((letter) => (
                        <div key={letter} className="flex h-7 w-7 items-center justify-center rounded-full border border-[#7fa8ff]/25 bg-[#7fa8ff]/[0.06] text-[9px] font-bold text-[#7fa8ff]/70">
                          {letter}
                        </div>
                      ))}
                    </div>
                  </div>
                ),
              },
            ].map(({ title, desc, fig }, i) => (
              <Reveal key={title} as="article" delay={i * 120} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#7fa8ff]/30 hover:shadow-[0_20px_60px_rgba(47,111,237,0.18)]">
                {fig}
                <h3 className="mt-4 text-sm font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-white/50">{desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section id="technology" aria-labelledby="how-title" className="relative mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <Reveal className="text-center">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              How It Works
            </span>
            <h2 id="how-title" className="mt-3 text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              From Signal To{" "}
              <span className="bg-gradient-to-r from-white to-[#7fa8ff] bg-clip-text text-transparent">Strategy</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/40">
              Three steps from raw data to a plan that fits the body you have today.
            </p>
          </Reveal>

          <Reveal className="relative mt-14">
            {/* Connector line (desktop) */}
            <div aria-hidden="true" className="absolute left-[16.66%] right-[16.66%] top-6 hidden h-px bg-white/[0.08] sm:block">
              <div className="grow-x h-full bg-gradient-to-r from-[#2f6fed] via-[#7fa8ff] to-[#2f6fed]" style={{ boxShadow: "0 0 12px rgba(127,168,255,0.8)" }} />
            </div>

            <ol className="relative grid gap-10 sm:grid-cols-3 sm:gap-5">
              {[
                {
                  n: "01", t: "Connect",
                  d: "Link Apple Health, Garmin or Whoop and tell FitMe your goal — fat loss, muscle, Hyrox or longevity.",
                  vis: (
                    <div className="flex flex-wrap gap-2">
                      {["Apple Health", "Garmin", "Whoop"].map((c, i) => (
                        <span key={c} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-medium text-white/70">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" style={{ boxShadow: "0 0 8px #7fa8ff", animation: `pulse-ring 2.4s ease-out ${i * 0.5}s infinite` }} />
                          {c}
                        </span>
                      ))}
                    </div>
                  ),
                },
                {
                  n: "02", t: "Adapt",
                  d: "Our AI reads sleep, HRV and training load, then reshapes today's workout and nutrition target.",
                  vis: (
                    <div className="space-y-2.5">
                      {[["Sleep", "82%"], ["HRV", "68%"], ["Load", "45%"]].map(([k, w]) => (
                        <div key={k} className="flex items-center gap-3 text-[10px] text-white/40">
                          <span className="w-9">{k}</span>
                          <div className="h-1.5 flex-1 rounded-full bg-white/[0.07]">
                            <div className="grow-x h-full rounded-full bg-gradient-to-r from-[#2f6fed] to-[#7fa8ff]" style={{ width: w }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  ),
                },
                {
                  n: "03", t: "Progress",
                  d: "Train, log by voice and watch recovery and performance trends compound week after week.",
                  vis: (
                    <svg viewBox="0 0 200 56" className="h-14 w-full" fill="none" aria-hidden="true">
                      <path d="M0 48 C30 46 40 36 70 34 C100 32 110 40 140 22 C165 8 180 10 200 4 L200 56 L0 56 Z" fill="rgba(127,168,255,0.1)" className="fade-late" />
                      <path pathLength={1} className="draw" d="M0 48 C30 46 40 36 70 34 C100 32 110 40 140 22 C165 8 180 10 200 4" stroke="#7fa8ff" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  ),
                },
              ].map(({ n, t, d, vis }, i) => (
                <GlowCard key={n} as="li" delay={i * 140} className="rounded-2xl border border-white/[0.08] bg-[#111114] px-6 pb-6 pt-10">
                  {/* Node */}
                  <span className="absolute left-1/2 top-0 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#7fa8ff]/40 bg-black font-mono text-sm font-bold text-[#7fa8ff] shadow-[0_0_24px_rgba(127,168,255,0.35)]">
                    {n}
                  </span>
                  <h3 className="text-center text-base font-bold text-white">{t}</h3>
                  <p className="mt-2 text-center text-xs leading-5 text-white/50">{d}</p>
                  <div className="mt-6 rounded-xl border border-white/[0.06] bg-[#0a0d14] p-4">{vis}</div>
                </GlowCard>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* ── YOUR ALL-IN-ONE RHYTHM ── */}
        <section aria-labelledby="rhythm-title" className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-40 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-[#2f6fed]/10 blur-[120px]" />
          <Reveal className="relative mb-3 text-center">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              Your Rhythm
            </span>
          </Reveal>
          <h2 id="rhythm-title" className="relative text-center text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
            Your All-In-One Rhythm
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-center text-sm leading-7 text-white/40">
            Movement, recovery, and nutrition — all flowing together in your
            personal health symphony.
          </p>

          <div className="relative mt-12 grid gap-4 md:grid-cols-3">
            {/* Steps — wide */}
            <GlowCard className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-7 md:col-span-2">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/35">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" /> Movement · Steps
                  </div>
                  <div className="mt-3 font-mono text-6xl font-bold tracking-tight text-white sm:text-7xl">
                    <CountUp end={220} />
                  </div>
                </div>
                <span className="rounded-full border border-[#7fa8ff]/25 bg-[#7fa8ff]/[0.08] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#7fa8ff]">Today</span>
              </div>
              <div className="mt-8 flex h-28 items-end gap-2 sm:gap-3">
                {[
                  ["M", 46], ["T", 62], ["W", 54], ["T", 80], ["F", 68], ["S", 96], ["S", 30],
                ].map(([d, h], i, arr) => (
                  <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                    <div
                      className="grow-y w-full rounded-lg"
                      style={{
                        height: `${h}%`,
                        transitionDelay: `${i * 80}ms`,
                        background: i === arr.length - 1
                          ? "linear-gradient(180deg,#a8c4ff,#2f6fed)"
                          : "linear-gradient(180deg,rgba(127,168,255,0.35),rgba(127,168,255,0.08))",
                        boxShadow: i === arr.length - 1 ? "0 0 24px rgba(127,168,255,0.45)" : undefined,
                      }}
                    />
                    <span className="text-[10px] uppercase text-white/30">{d}</span>
                  </div>
                ))}
              </div>
            </GlowCard>

            {/* Calories — ring */}
            <GlowCard delay={100} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-7">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/35">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" /> Calories
              </div>
              <div className="relative mx-auto mt-6 flex h-40 w-40 items-center justify-center">
                <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100" fill="none" aria-hidden="true">
                  <circle cx="50" cy="50" r="42" stroke="rgba(127,168,255,0.12)" strokeWidth="8" />
                  <circle cx="50" cy="50" r="42" pathLength={1} className="draw-to" style={{ ["--to" as string]: 0.6 }} stroke="url(#cal-grad)" strokeWidth="8" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="cal-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#2f6fed" />
                      <stop offset="100%" stopColor="#a8c4ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="text-center">
                  <div className="font-mono text-4xl font-bold text-white"><CountUp end={40} /></div>
                  <div className="text-[10px] uppercase tracking-widest text-white/35">kcal burned</div>
                </div>
              </div>
            </GlowCard>

            {/* Weight trend */}
            <GlowCard delay={150} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/35">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" /> Active Training
                </div>
                <div className="flex gap-1 text-[9px] font-semibold uppercase text-white/30">
                  <span className="rounded-md bg-[#7fa8ff]/15 px-1.5 py-0.5 text-[#7fa8ff]">1M</span>
                  <span className="px-1.5 py-0.5">3M</span>
                </div>
              </div>
              <div className="mt-3 font-mono text-5xl font-bold text-white">
                81<span className="text-white/40">,</span>80
                <span className="ml-2 text-base font-normal text-white/35">kg</span>
              </div>
              <svg viewBox="0 0 200 70" className="mt-4 h-20 w-full overflow-visible" fill="none" aria-hidden="true">
                <defs>
                  <linearGradient id="wt-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7fa8ff" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#7fa8ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path className="fade-late" d="M0 14 C25 18 35 30 60 28 C85 26 95 40 120 38 C145 36 160 50 200 46 L200 70 L0 70 Z" fill="url(#wt-fill)" />
                <path pathLength={1} className="draw" d="M0 14 C25 18 35 30 60 28 C85 26 95 40 120 38 C145 36 160 50 200 46" stroke="#7fa8ff" strokeWidth="2.5" strokeLinecap="round" />
                <circle className="fade-late" cx="200" cy="46" r="4" fill="#7fa8ff" />
              </svg>
            </GlowCard>

            {/* Recovery */}
            <GlowCard delay={200} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-7">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/35">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Recovery
              </div>
              <div className="mt-3 font-mono text-5xl font-bold text-white">
                <CountUp end={86} /><span className="text-xl text-white/35">%</span>
              </div>
              <p className="mt-1 text-[11px] text-white/40">Ready for a strong session</p>
              <div className="mt-5 space-y-2.5">
                {[["Sleep", "88%"], ["HRV", "74%"], ["Strain", "36%"]].map(([k, w]) => (
                  <div key={k} className="flex items-center gap-3 text-[10px] text-white/40">
                    <span className="w-9">{k}</span>
                    <div className="h-1.5 flex-1 rounded-full bg-white/[0.07]">
                      <div className="grow-x h-full rounded-full bg-gradient-to-r from-[#2f6fed] to-[#7fa8ff]" style={{ width: w }} />
                    </div>
                  </div>
                ))}
              </div>
            </GlowCard>

            {/* Nutrition */}
            <GlowCard delay={250} className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] p-7">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/35">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Nutrition · Macros
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { k: "Protein", v: "142", of: "180g", w: "79%", c: "from-[#2f6fed] to-[#7fa8ff]" },
                  { k: "Carbs", v: "210", of: "260g", w: "81%", c: "from-[#7fa8ff] to-[#cfe0ff]" },
                  { k: "Fat", v: "58", of: "70g", w: "83%", c: "from-[#4a5fa8] to-[#7fa8ff]" },
                ].map(({ k, v, of, w, c }) => (
                  <div key={k}>
                    <div className="mb-1.5 flex justify-between text-[11px]">
                      <span className="text-white/55">{k}</span>
                      <span className="text-white/80">{v}<span className="text-white/30"> / {of}</span></span>
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.07]">
                      <div className={`grow-x h-full rounded-full bg-gradient-to-r ${c}`} style={{ width: w }} />
                    </div>
                  </div>
                ))}
              </div>
            </GlowCard>
          </div>
        </section>

        {/* ── FAQ (crawlable; mirrors FAQPage JSON-LD in index.html) ── */}
        <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <Reveal className="text-center">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              FAQ
            </span>
            <h2 id="faq-title" className="mt-3 text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              Questions, Answered
            </h2>
          </Reveal>
          <div className="mt-10 space-y-3">
            {[
              { q: "What is FitMe?", a: "FitMe is an AI-powered fitness companion that combines the precision of a tracker with the intuition of a coach, adapting your workouts, nutrition and recovery every day." },
              { q: "Which workout styles does FitMe support?", a: "Yoga, weight training, resistance training, Hyrox, endurance training and combined fitness programs." },
              { q: "Does FitMe sync with my wearables?", a: "FitMe is designed to sync with Apple Health, Garmin, Whoop and more so your fitness data stays complete." },
              { q: "How does FitMe personalise nutrition?", a: "Choose a strategy such as caloric deficit, caloric surplus, body recomposition or eating healthy, and FitMe aligns your plan with your training and goals." },
            ].map(({ q, a }, i) => (
              <Reveal key={q} delay={i * 80}>
                <details className="group rounded-2xl border border-white/[0.08] bg-[#111114] px-6 py-4 transition-colors open:border-[#7fa8ff]/25">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
                    <h3 className="text-sm font-semibold">{q}</h3>
                    <svg className="chev h-4 w-4 shrink-0 text-[#7fa8ff] transition-transform duration-300" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="3 6 8 11 13 6" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-xs leading-6 text-white/55">{a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── YOUR NEXT BEST SELF STARTS HERE ── */}
        <section id="community" aria-labelledby="cta-title" className="relative mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2f6fed]/15 blur-[110px]" />
          <Reveal className="relative mb-3">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              Final Push
            </span>
          </Reveal>
          <h2 id="cta-title" className="relative text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
            Your Next Best Self Starts Here
          </h2>

          <div className="relative mt-8">
            <button
              type="button"
              onClick={onSignupClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#2f6fed] px-8 py-3.5 text-sm font-bold text-white shadow-[0_10px_32px_rgba(47,111,237,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3f7cff] hover:shadow-[0_14px_40px_rgba(47,111,237,0.55)]"
            >
              Download App
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="2" x2="8" y2="14" />
                <polyline points="3 9 8 14 13 9" />
              </svg>
            </button>
          </div>

          {/* Two phone mockups */}
          <Reveal delay={150} className="relative mt-16 flex items-end justify-center gap-5">

            <div className="relative mb-2 w-[185px] -rotate-6 overflow-hidden rounded-[28px] border border-white/10 bg-[#111114] shadow-[0_32px_80px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:-rotate-4">
              <div className="px-4 pt-5 pb-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-widest text-white/35">Last Run</span>
                  <div className="h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" />
                </div>
                <svg viewBox="0 0 160 70" fill="none" className="w-full">
                  <path d="M8 55 C22 55 26 18 46 16 C66 14 70 42 90 30 C110 18 118 44 138 36 C152 30 158 18 165 16"
                    stroke="rgba(127,168,255,0.18)" strokeWidth="2" strokeLinecap="round" />
                  <path d="M8 55 C22 55 26 18 46 16 C66 14 70 42 90 30 C110 18 118 44 138 36"
                    stroke="#7fa8ff" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="8" cy="55" r="3" fill="rgba(127,168,255,0.4)" />
                  <circle cx="138" cy="36" r="4" fill="#7fa8ff" />
                  <circle cx="138" cy="36" r="7" fill="rgba(127,168,255,0.2)" />
                </svg>
                <div className="mt-3 font-mono text-xl font-bold tracking-tight text-white">
                  40:28:02
                </div>
                <div className="mt-2 flex gap-1.5">
                  {["220", "1:38", "108"].map((v) => (
                    <div key={v} className="flex-1 rounded-lg bg-[rgba(127,168,255,0.08)] py-1.5 text-center">
                      <div className="text-[11px] font-bold text-white">{v}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex justify-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2f6fed]">
                    <svg viewBox="0 0 16 16" fill="white" className="h-4 w-4 translate-x-0.5">
                      <polygon points="4,2 14,8 4,14" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative w-[218px] overflow-hidden rounded-[32px] border border-white/10 bg-[#111114] shadow-[0_40px_100px_rgba(0,0,0,0.7)]">
              <div className="relative h-52 overflow-hidden bg-[#15161a]">
                <img
                  src="/image.png"
                  alt="FitMe home gym"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,#111114_100%)]" />
                <div className="absolute bottom-3 left-4">
                  <div className="text-sm font-bold leading-none text-white">Morning</div>
                  <div className="mt-0.5 text-xs text-white/50">Steve</div>
                </div>
                <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-sm">
                  <div className="h-1.5 w-1.5 rounded-full bg-[#7fa8ff]" />
                  <span className="text-[9px] text-white/60">Live</span>
                </div>
              </div>
              <div className="flex items-center justify-between px-4 py-2.5">
                <span className="text-[10px] uppercase tracking-widest text-white/35">Today's Plan</span>
                <span className="text-[10px] text-[#7fa8ff]">View all</span>
              </div>
              <div className="flex gap-2 px-4 pb-5">
                <div className="flex-1 rounded-full bg-[rgba(127,168,255,0.14)] py-2 text-center text-[10px] font-semibold text-[#7fa8ff]">Workout</div>
                <div className="flex-1 rounded-full bg-white/[0.05] py-2 text-center text-[10px] font-medium text-white/40">Nutrition</div>
                <div className="flex-1 rounded-full bg-white/[0.05] py-2 text-center text-[10px] font-medium text-white/40">Rest</div>
              </div>
            </div>
          </Reveal>
        </section>
      </div>
      </main>
      <div className="bg-black">

        {/* ── FOOTER ── */}
        <footer className="border-t border-white/[0.08] px-4 pb-16 pt-12 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-xs font-bold text-white">F</span>
                  <span className="text-base font-bold text-white">FitMe</span>
                </div>
                <p className="mt-3 max-w-[180px] text-xs leading-5 text-white/28">
                  AI-powered fitness companion for every body.
                </p>
              </div>
              <nav aria-label="Footer" className="flex gap-10 sm:gap-14">
                {[
                  { heading: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
                  { heading: "Company", links: ["About", "Blog", "Careers", "Press"] },
                  { heading: "Legal", links: ["Privacy", "Terms", "Security", "Cookies"] },
                ].map(({ heading, links }) => (
                  <div key={heading}>
                    <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/30">
                      {heading}
                    </div>
                    <ul className="space-y-2.5">
                      {links.map((link) => (
                        <li key={link}>
                          <a href={link === "Features" ? "#features" : link === "About" ? "#companion" : "#faq"} className="text-xs text-white/40 transition-colors duration-200 hover:text-white">
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>

            <div className="mt-12 flex items-center justify-between border-t border-white/[0.08] pt-6">
              <span className="text-[11px] text-white/20">© 2026 FitMe. All rights reserved.</span>
              <span className="text-[11px] text-white/20">Built with ♥ for movers</span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default LandingPage;
