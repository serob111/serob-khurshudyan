import { architecture } from "@/lib/data";

export default function Architecture() {
  return (
    <section className="mx-auto max-w-[1240px] px-6 pb-5 pt-24 sm:px-10 lg:pt-28">
      <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[52px]">
        What sits behind one subscription
      </h2>
      <p className="mt-3.5 max-w-[560px] text-lg text-muted">
        The parts I design and run end to end, so a renewal gets charged, retried and recorded without anyone noticing.
      </p>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-7">
        {architecture.map((node, i) => (
          <li key={node.title} className="lift relative rounded-[18px] border border-line bg-surface p-6">
            {i > 0 && (
              <span aria-hidden="true" className="absolute -left-[29px] top-[46px] hidden h-0.5 w-7 bg-line lg:block">
                <span
                  className="packet absolute -top-[3px] size-2 rounded-full"
                  style={{ background: i === architecture.length - 1 ? "#12A150" : "var(--accent)", animationDelay: `${(i - 1) * 0.4}s` }}
                />
              </span>
            )}
            <span
              className={`flex size-11 items-center justify-center rounded-xl text-[15px] font-bold text-white ${i === 0 ? "pulse" : ""}`}
              style={{ background: node.color }}
            >
              {node.mark}
            </span>
            <div className="mt-[18px] text-lg font-semibold">{node.title}</div>
            <div className="mt-1.5 text-[15px] leading-normal text-muted">{node.text}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
