import React from "react";
import Header from "../components/Header";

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
  return (
    <div className="overflow-x-hidden bg-black font-sans">

      {/* ══════════════════════════════════════
          HERO — rounded card, image.png background
      ══════════════════════════════════════ */}
      <section className="px-3 pb-3 pt-3 sm:px-5 sm:pt-5">
        <div className="relative mx-auto min-h-[92vh] w-full max-w-[1400px] overflow-hidden rounded-[28px] border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
          {/* Background photo */}
          <img
            src="/image.png"
            alt="Home gym setup"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* Left-to-right dark overlay for legible text, photo stays visible on the right */}
          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(6,7,9,0.94)_0%,rgba(6,7,9,0.80)_30%,rgba(6,7,9,0.40)_58%,rgba(6,7,9,0.12)_100%)]" />
          {/* Bottom fade so the stats row stays readable */}
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/75 to-transparent" />

          <Header onSignupClick={onSignupClick} buttonLabel="Sign Up" />

          <main className="relative z-10 flex min-h-[92vh] w-full max-w-6xl flex-col px-6 pb-10 pt-4 sm:px-10">
            <div className="mt-12 max-w-xl sm:mt-16">
              <span className="inline-flex rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7fa8ff]">
                Next-Gen Fitness
              </span>

              <h1 className="mt-5 text-[2.75rem] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.2rem]">
                AI-Powered
                <br />
                Precision Fitness
              </h1>

              <p className="mt-5 max-w-md text-sm leading-6 text-white/55 sm:text-base">
                Experience the future of fitness with FitMe's intelligent AI
                coaching system.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onSignupClick}
                  className="inline-flex items-center gap-2 rounded-full bg-[#2f6fed] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(47,111,237,0.4)] transition-colors duration-200 hover:bg-[#3f7cff]"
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
            <div className="mt-auto grid grid-cols-3 gap-6 pt-16 sm:max-w-lg">
              {[
                { value: "50K+", label: "Active members" },
                { value: "32%", label: "Faster results" },
                { value: "4.9/5", label: "Average app rating" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {value}
                  </div>
                  <div className="mt-1 text-xs text-white/45">{label}</div>
                </div>
              ))}
            </div>
          </main>

          {/* Watermark */}
          <div className="pointer-events-none absolute bottom-6 right-8 hidden text-xs font-bold tracking-[0.2em] text-white/25 sm:block">
            FITME
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          AI COMPANION + PHONE MOCKUP
      ══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-black px-4 pb-0 pt-20 sm:px-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_70%_60%_at_50%_-10%,rgba(47,111,237,0.22)_0%,transparent_70%)]" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.25)] bg-[rgba(127,168,255,0.08)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
            AI Wellness Companion
          </span>
          <p className="mx-auto mt-6 max-w-2xl text-3xl font-bold leading-snug tracking-[-0.03em] text-white sm:text-4xl">
            FitMe combines the precision of a tracker with the intuition of a
            coach — helping you move better, eat smarter, and rest deeper.
          </p>
        </div>

        {/* Phone mockup */}
        <div className="relative mt-12 flex justify-center pb-0">
          <div className="relative z-10 w-[270px] overflow-hidden rounded-[38px] border border-white/10 bg-[#111114] shadow-[0_40px_100px_rgba(0,0,0,0.7)]">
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
                    strokeDasharray="170 56" strokeLinecap="round" />
                </svg>
                <span className="text-[26px] font-bold text-white">75</span>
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
                    <div className="h-[5px] rounded-full bg-[#7fa8ff]" style={{ width: pct }} />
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
        </div>
      </section>

      {/* ══════════════════════════════════════
          DARK SECTIONS
      ══════════════════════════════════════ */}
      <div className="bg-black">

        {/* ── ACTIVITY TRACKER ── */}
        <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114] px-8 py-12 text-center sm:px-16">
            <div className="flex justify-center">
              <div className="relative h-28 w-72">
                <div className="absolute" style={{ left: "66%", top: "48%", transform: "translate(-50%,-50%)" }}>
                  <div className="h-3.5 w-3.5 rounded-full bg-[#7fa8ff]" />
                </div>
                <svg className="absolute inset-0 h-full w-full" viewBox="0 0 290 112" fill="none">
                  <path
                    d="M18 85 C32 85 38 42 62 38 C86 34 92 68 118 52 C144 36 152 72 178 64 C204 56 216 36 248 42 C268 46 278 32 290 30"
                    stroke="rgba(127,168,255,0.14)" strokeWidth="2.5" strokeLinecap="round"
                  />
                  <path
                    d="M18 85 C32 85 38 42 62 38 C86 34 92 68 118 52 C144 36 152 72 178 64"
                    stroke="#7fa8ff" strokeWidth="2.5" strokeLinecap="round"
                  />
                  <circle cx="18" cy="85" r="4" fill="rgba(127,168,255,0.35)" />
                </svg>
              </div>
            </div>

            <div className="mt-8">
              <div className="font-mono text-5xl font-bold tracking-[-0.04em] text-white sm:text-6xl">
                40:28:02
              </div>
              <div className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-white/30">
                Total Duration
              </div>
            </div>

            <div className="mt-8 flex justify-center divide-x divide-white/[0.08]">
              {[
                { label: "Steps", value: "220" },
                { label: "Pace /km", value: "1:38" },
                { label: "Avg BPM", value: "108" },
              ].map(({ label, value }) => (
                <div key={label} className="flex-1 px-6 text-center">
                  <div className="text-2xl font-bold text-white sm:text-3xl">{value}</div>
                  <div className="mt-0.5 text-[10px] uppercase tracking-wider text-white/30">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FITNESS THAT UNDERSTANDS YOU ── */}
        <section id="features" className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <div className="mb-3 text-center">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              Smart Training
            </span>
          </div>
          <h2 className="text-center text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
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
                        <div key={i} className="w-[3px] rounded-full bg-[#7fa8ff]/40" style={{ height: `${h}px` }} />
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
            ].map(({ title, desc, fig }) => (
              <div key={title} className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111114] p-5">
                {fig}
                <h3 className="mt-4 text-sm font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-[11px] leading-5 text-white/38">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── YOUR ALL-IN-ONE RHYTHM ── */}
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
          <div className="mb-3 text-center">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              Your Rhythm
            </span>
          </div>
          <h2 className="text-center text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
            Your All-In-One Rhythm
          </h2>
          <p className="mx-auto mt-4 max-w-md text-center text-sm leading-7 text-white/38">
            Movement, recovery, and nutrition — all flowing together in your
            personal health symphony.
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#111114]">
            <div className="grid grid-cols-2 divide-x divide-white/[0.08] border-b border-white/[0.08]">
              {[
                { icon: "🏃", tag: "Steps", value: "220", bars: [6, 10, 14, 8, 18, 22, 16, 12, 20, 14, 10, 18, 8, 14, 20, 16, 12, 10] },
                { icon: "🔥", tag: "Calories", value: "40", bars: [8, 14, 10, 18, 12, 6, 16, 20, 14, 10, 18, 8, 12, 16, 10, 14, 8, 12] },
              ].map(({ icon, tag, value, bars }) => (
                <div key={tag} className="px-7 py-8">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/30">
                    <span>{icon}</span>
                    <span>{tag}</span>
                  </div>
                  <div className="mt-2 font-mono text-5xl font-bold text-white sm:text-6xl">
                    {value}
                  </div>
                  <div className="mt-4 flex items-end gap-[3px]">
                    {bars.map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm"
                        style={{
                          height: `${h}px`,
                          background: i > bars.length - 6
                            ? "#7fa8ff"
                            : "rgba(127,168,255,0.22)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="px-7 py-8">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/30">
                <span>⚖</span>
                <span>Active Training</span>
              </div>
              <div className="mt-2 font-mono text-5xl font-bold text-white sm:text-6xl">
                81<span className="text-white/40">,</span>80
                <span className="ml-3 text-base font-normal text-white/30">kg</span>
              </div>
              <div className="mt-4 flex items-end gap-[3px]">
                {[10, 14, 18, 12, 20, 16, 24, 18, 14, 10, 16, 22, 18, 14, 20, 16, 12, 18, 14, 10, 16, 12, 18, 20, 16].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-sm"
                    style={{
                      height: `${h}px`,
                      background: i > 18
                        ? "#7fa8ff"
                        : "rgba(127,168,255,0.22)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── YOUR NEXT BEST SELF STARTS HERE ── */}
        <section className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6">
          <div className="mb-3">
            <span className="inline-flex rounded-full border border-[rgba(127,168,255,0.22)] bg-[rgba(127,168,255,0.07)] px-4 py-1.5 text-xs font-medium tracking-wide text-[#7fa8ff]">
              Final Push
            </span>
          </div>
          <h2 className="text-4xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-5xl lg:text-[3.6rem]">
            Your Next Best Self Starts Here
          </h2>

          <div className="mt-8">
            <button
              type="button"
              onClick={onSignupClick}
              className="inline-flex items-center gap-2 rounded-full bg-[#2f6fed] px-8 py-3.5 text-sm font-bold text-white shadow-[0_10px_32px_rgba(47,111,237,0.4)] transition-colors duration-200 hover:bg-[#3f7cff]"
            >
              Download App
              <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="2" x2="8" y2="14" />
                <polyline points="3 9 8 14 13 9" />
              </svg>
            </button>
          </div>

          {/* Two phone mockups */}
          <div className="mt-16 flex items-end justify-center gap-5">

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
          </div>
        </section>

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
              <div className="flex gap-10 sm:gap-14">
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
                          <a href="#" className="text-xs text-white/40 transition-colors duration-200 hover:text-white">
                            {link}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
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
