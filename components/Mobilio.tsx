"use client";

import { useEffect, useRef, useState } from "react";

const stages = ["Paste a website address", "Reading the site", "Preparing the app shell", "Signing the build", "Done"];

export default function Mobilio() {
  const [step, setStep] = useState(-1);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  function runBuild() {
    if (timer.current) clearInterval(timer.current);
    setStep(0);
    timer.current = setInterval(() => {
      setStep((s) => {
        if (s + 1 >= 4 && timer.current) clearInterval(timer.current);
        return Math.min(s + 1, 4);
      });
    }, 1100);
  }

  const s = Math.max(0, step);
  const done = s === 4;
  const label = step === -1 ? "Run a test build" : done ? "Run it again" : "Building…";

  return (
    <section id="mobilio" className="mx-auto max-w-[1240px] scroll-mt-6 px-6 py-24 sm:px-10">
      <div
        className="grid items-center gap-14 overflow-hidden rounded-[28px] p-8 text-[#E6EBF5] sm:p-12 lg:grid-cols-[1.2fr_1fr] lg:p-[72px]"
        style={{
          background:
            "radial-gradient(circle at 85% 20%, rgba(79,107,255,.45), transparent 45%), radial-gradient(circle at 70% 100%, rgba(47,208,122,.18), transparent 40%), #0A1633",
        }}
      >
        <div>
          <p className="text-base text-[#8FA0C4]">My own product, launching in 2027</p>
          <h2 className="mt-4 text-5xl font-semibold leading-none tracking-[-0.05em] sm:text-[72px]">Mobilio</h2>
          <p className="mt-5 text-xl leading-snug sm:text-2xl">Turn a website into a native iOS app without a Mac or Xcode.</p>
          <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-[#AEBBD8]">
            I&apos;m the founder and only engineer. It runs on a React Native shell with native features you switch on
            without code, re-signs a prebuilt app instead of compiling a new one for every request, and talks to App Store
            Connect to handle certificates and releases.
          </p>
          <button
            type="button"
            onClick={runBuild}
            disabled={step >= 0 && !done}
            className="mt-8 cursor-pointer rounded-xl bg-white px-6 py-4 text-[17px] font-medium text-navy transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-80"
          >
            {label}
          </button>
        </div>

        <div className="flex justify-center [perspective:1200px]">
          <div
            className="h-[540px] w-[270px] rounded-[46px] bg-[#050B1C] p-3 shadow-[0_60px_100px_-40px_rgba(0,0,0,.7),inset_0_0_0_1px_rgba(255,255,255,.08)]"
            style={{ transform: "rotateY(-14deg) rotateX(4deg)" }}
            aria-live="polite"
          >
            <div className="flex h-full flex-col gap-4 rounded-[36px] bg-[#111C3A] px-5 py-[30px]">
              <div className="text-[13px] text-[#8FA0C4]">New app</div>
              <div className="min-h-[46px] rounded-xl border border-[#23305A] bg-navy p-3 font-mono text-[13px]">
                {step === -1 ? "" : "your-shop.com"}
              </div>
              <div className="text-[17px] font-semibold">{stages[s]}</div>
              <div className="h-1 overflow-hidden rounded-full bg-[#23305A]">
                <div
                  className="h-full rounded-full bg-[#4F6BFF] transition-[width] duration-1000 ease-[cubic-bezier(.19,1,.22,1)]"
                  style={{ width: `${s * 25}%` }}
                />
              </div>
              <div
                className="flex flex-1 flex-col items-center justify-center gap-2.5 rounded-[22px] border border-[#23305A] bg-navy transition-[opacity,transform] duration-700"
                style={{ opacity: done ? 1 : 0.12, transform: `scale(${done ? 1 : 0.92})` }}
              >
                <div className="size-[68px] rounded-[18px]" style={{ background: "linear-gradient(135deg,#4F6BFF,#2FD07A)" }} />
                <div className="text-[15px] font-semibold">Your Shop</div>
                <div className="text-[13px] text-[#8FA0C4]">Ready to install</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
