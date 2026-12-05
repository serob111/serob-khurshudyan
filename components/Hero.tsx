"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { heroEvents, profile, type EventTone } from "@/lib/data";
import Nav from "@/components/Nav";

const toneColor: Record<EventTone, string> = {
  ok: "#2FD07A",
  warn: "#F5B14C",
  err: "#FF6B6B",
  info: "#7C93FF",
  idle: "#5B6B91",
};

// The console loops through 11 ticks: 7 events appear, the last ticks hold, then it resets.
const LOOP = 11;

export default function Hero() {
  const [tick, setTick] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % LOOP), 1100);
    return () => clearInterval(id);
  }, []);

  function handleMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  }

  const visible = tick < LOOP - 1;
  const step = tick >= 6 ? 4 : tick >= 5 ? 3 : tick >= 4 ? 2 : tick >= 2 ? 1 : 0;
  const renewed = step === 4 && visible;
  const recovery = [
    { label: "Fail", color: "#FF6B6B" },
    { label: "3DS", color: "#F5B14C" },
    { label: "Retry", color: "#7C93FF" },
    { label: "Paid", color: "#2FD07A" },
  ];

  return (
    <div className="theme-dark relative overflow-hidden bg-navy text-ink">
      <div aria-hidden="true" className="blueprint absolute inset-0" />
      <div
        aria-hidden="true"
        className="absolute -right-[10%] -top-[20%] size-[900px] rounded-full blur-[20px]"
        style={{ background: "radial-gradient(circle, rgba(45,75,255,.35), transparent 60%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-[40%] -left-[15%] size-[700px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(47,208,122,.12), transparent 60%)" }}
      />
      <svg aria-hidden="true" viewBox="0 0 1440 900" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 size-full">
        <path className="flow-line" d="M-20 700 C 300 640, 520 760, 760 560 S 1180 300, 1460 360" fill="none" stroke="rgba(124,147,255,.35)" strokeWidth="1.5" strokeDasharray="6 14" />
        <path className="flow-line" style={{ animationDuration: "12s" }} d="M-20 780 C 360 720, 640 820, 900 640 S 1260 520, 1460 560" fill="none" stroke="rgba(47,208,122,.3)" strokeWidth="1.5" strokeDasharray="2 12" />
        <path className="flow-line" style={{ animationDuration: "14s" }} d="M700 -20 C 760 200, 980 220, 1100 420 S 1300 760, 1460 820" fill="none" stroke="rgba(124,147,255,.22)" strokeWidth="1" strokeDasharray="40 30" />
      </svg>

      <div className="relative">
        <Nav />

        <section
          id="top"
          onMouseMove={handleMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className="mx-auto grid max-w-[1240px] items-center gap-16 px-6 pb-24 pt-14 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-28 lg:pt-24"
        >
          <div>
            <p className="fade-in text-[17px] text-muted" style={{ animationDelay: "0.1s" }}>
              Senior full-stack engineer in Armenia, working with teams in the US and Europe
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[68px]">
              <span className="line-mask"><span style={{ animationDelay: "0.15s" }}>Billing, AI and</span></span>
              <span className="line-mask"><span style={{ animationDelay: "0.27s" }}>the backend that</span></span>
              <span className="line-mask"><span style={{ animationDelay: "0.39s" }}>holds them up.</span></span>
            </h1>
            <p className="fade-in mt-7 max-w-[520px] text-lg leading-relaxed text-muted sm:text-xl" style={{ animationDelay: "0.7s" }}>
              Six years of Node.js, TypeScript and Next.js. I build subscription payments that recover failed renewals, AI
              assistants grounded in real data, and the queues and databases underneath.
            </p>
            <div className="fade-in mt-9 flex flex-wrap gap-3" style={{ animationDelay: "0.85s" }}>
              <a
                href="#contact"
                className="rounded-xl bg-accent px-6 py-4 text-[17px] font-medium text-white shadow-[0_10px_30px_-10px_var(--accent)] transition-transform hover:-translate-y-0.5"
              >
                Discuss a project
              </a>
              <a
                href="#work"
                className="rounded-xl border border-line bg-surface px-6 py-4 text-[17px] font-medium text-ink transition-transform hover:-translate-y-0.5"
              >
                See case studies
              </a>
            </div>

            <a
              href={profile.toptalListing}
              target="_blank"
              rel="noreferrer noopener"
              className="award fade-in mt-11 inline-flex items-center gap-5 rounded-[20px] py-5 pl-5 pr-6 text-[#F2F5FC]"
              style={{ animationDelay: "1s" }}
            >
              <span
                className="flex size-[76px] flex-none flex-col items-center justify-center rounded-[18px] leading-none text-[#2A1C05] shadow-[0_12px_30px_-10px_rgba(233,185,73,.7)]"
                style={{ background: "linear-gradient(145deg,#FFE29A,#E9B949 55%,#B9852A)" }}
              >
                <span className="text-xs font-semibold">TOP</span>
                <span className="text-[34px] font-bold tracking-[-0.04em]">10</span>
              </span>
              <span className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-gold">Toptal, 2026</span>
                <span className="text-lg font-semibold leading-tight tracking-tight sm:text-[21px]">
                  Top 10 OpenAI developers near Dubai
                </span>
                <span className="text-[15px] text-muted">Vetted in Toptal&apos;s top 3% of talent. View the listing</span>
              </span>
            </a>
          </div>

          <div className="fade-in [perspective:1600px]" style={{ animationDelay: "0.5s" }}>
            <div
              className="relative transition-transform duration-[900ms] ease-[cubic-bezier(.19,1,.22,1)] [transform-style:preserve-3d]"
              style={{ transform: `rotateY(${-10 + tilt.x * 14}deg) rotateX(${6 - tilt.y * 10}deg)` }}
            >
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-28 hidden w-60 rounded-2xl border border-line bg-surface p-[18px] text-sm text-muted shadow-[0_30px_60px_-30px_rgba(10,22,51,.35)] sm:block lg:-right-10"
                style={{ transform: "translateZ(-90px)" }}
              >
                <div className="font-semibold text-ink">Renewal recovery</div>
                <div className="mt-3 flex items-center gap-1.5">
                  {recovery.map((r, i) => (
                    <span key={r.label} className="contents">
                      {i > 0 && <span className="h-0.5 flex-1 bg-line" />}
                      <span
                        className="size-3.5 flex-none rounded-full transition-colors duration-500"
                        style={{ background: step >= i + 1 ? r.color : "var(--line)" }}
                      />
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-xs">
                  {recovery.map((r) => (
                    <span key={r.label}>{r.label}</span>
                  ))}
                </div>
              </div>

              <div
                className="relative rounded-[20px] bg-[#0C1838] px-[22px] pb-[18px] pt-[22px] text-[#E6EBF5] shadow-[0_50px_120px_-30px_rgba(45,75,255,.45),inset_0_0_0_1px_rgba(124,147,255,.22)]"
                role="img"
                aria-label="Illustration of a failed-renewal recovery flow: payment failed, 3D Secure, retry, paid"
              >
                <div className="flex items-center justify-between text-sm text-[#8FA0C4]">
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#2FD07A]" />
                    Production events
                  </span>
                  <span className="font-mono text-[13px]">12:04:{String(10 + tick * 3).padStart(2, "0")} UTC</span>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  {heroEvents.map((ev, i) => {
                    const on = tick > i && visible;
                    const latest = on && tick - 1 === i;
                    return (
                      <div
                        key={ev.name}
                        className="event-row flex items-center gap-3 rounded-xl px-3.5 py-3"
                        style={{
                          background: latest ? "rgba(124,147,255,.14)" : "rgba(255,255,255,.04)",
                          opacity: on ? 1 : 0,
                          transform: on ? "translateZ(0)" : "translateZ(-160px) translateY(24px)",
                          filter: on ? "none" : "blur(6px)",
                        }}
                      >
                        <span className="size-2 flex-none rounded-full" style={{ background: toneColor[ev.tone] }} />
                        <span className="min-w-0 flex-1 truncate font-mono text-[13.5px]">{ev.name}</span>
                        <span className="whitespace-nowrap text-[13px] text-[#8FA0C4]">{ev.meta}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-4 flex items-center gap-2.5 rounded-[14px] border border-line bg-surface px-[18px] py-3.5 text-[15px] font-semibold text-ink shadow-[0_30px_60px_-24px_rgba(10,22,51,.45)] transition-[opacity,transform] duration-700 sm:-left-9"
                style={{ opacity: renewed ? 1 : 0, transform: `translateZ(110px) translateY(${renewed ? 0 : 20}px)` }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#12A150" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                Subscription renewed
              </div>
            </div>
            <p className="mt-7 text-center text-[13px] text-muted">Illustration of a failed-renewal recovery flow</p>
          </div>
        </section>
      </div>
    </div>
  );
}
