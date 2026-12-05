import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="mt-20 border-y border-line bg-surface">
      <dl className="mx-auto grid max-w-[1240px] gap-10 px-6 py-11 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.value}>
            <dt className="text-4xl font-semibold tracking-[-0.03em]">{s.value}</dt>
            <dd className="mt-2 text-base leading-normal text-muted">{s.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
