import { workSteps, tools } from "@/lib/data";

export default function Process() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 pb-24 pt-10 sm:px-10">
      <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-[52px]">How we&apos;d work together</h2>
      <ol className="mt-11 grid gap-5 md:grid-cols-3">
        {workSteps.map((p, i) => (
          <li key={p.title} className="lift rounded-[20px] border border-line bg-surface p-8">
            <div className="text-[44px] font-semibold tracking-[-0.04em] text-accent">{i + 1}</div>
            <div className="mt-3.5 text-[21px] font-semibold">{p.title}</div>
            <p className="mt-2.5 text-base leading-relaxed text-muted">{p.text}</p>
          </li>
        ))}
      </ol>

      <h3 className="mt-20 text-[28px] font-semibold tracking-tight">Tools I use every week</h3>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        {tools.map((t) => (
          <li key={t} className="lift rounded-[14px] border border-line bg-surface px-3 py-[18px] text-center text-[15px] font-medium">
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
