"use client";

import { useState } from "react";
import { cases } from "@/lib/data";

export default function Cases() {
  const [open, setOpen] = useState(0);

  return (
    <section id="work" className="mx-auto max-w-[1240px] scroll-mt-6 px-6 pb-10 pt-28 sm:px-10 lg:pt-32">
      <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-[52px]">Case studies</h2>
      <p className="mb-12 mt-3.5 text-lg text-muted">Open one to see what I built and how.</p>

      <div className="border-t border-line">
        {cases.map((cs, i) => {
          const isOpen = open === i;
          return (
            <div key={cs.title} className="border-b border-line transition-colors hover:bg-hover">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : i)}
                aria-expanded={isOpen}
                aria-controls={`case-${i}`}
                className="grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-6 px-2 py-8 text-left md:grid-cols-[120px_1fr_auto]"
              >
                <span className="hidden text-base text-muted md:block">{cs.year}</span>
                <span>
                  <span className="block text-2xl font-semibold tracking-[-0.03em] sm:text-[30px]">{cs.title}</span>
                  <span className="mt-1.5 block text-base text-muted">
                    <span className="md:hidden">{cs.year}, </span>
                    {cs.org}
                  </span>
                </span>
                <span
                  className="flex size-11 items-center justify-center rounded-full border border-line transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)]"
                  style={{ transform: `rotate(${isOpen ? 45 : 0}deg)` }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div
                id={`case-${i}`}
                className="grid transition-[grid-template-rows,opacity] duration-[600ms] ease-[cubic-bezier(.19,1,.22,1)]"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr", opacity: isOpen ? 1 : 0 }}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="grid gap-6 px-2 pb-9 md:grid-cols-[1.4fr_1fr] md:gap-12 md:pl-[152px]">
                    <p className="text-lg leading-relaxed">{cs.body}</p>
                    <p className="text-[15px] leading-[1.8] text-muted">{cs.stack}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
