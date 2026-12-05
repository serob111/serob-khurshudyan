import { education, experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto grid max-w-[1240px] scroll-mt-6 gap-12 px-6 pb-24 pt-10 sm:px-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-[52px]">Experience</h2>
        <p className="mt-4 max-w-[380px] text-lg leading-relaxed text-muted">Six years across product companies, agencies and contracts.</p>
        <p className="mt-4 text-base text-muted">{education}</p>
      </div>
      <ol className="border-t border-line">
        {experience.map((e) => (
          <li key={e.org} className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-line py-5 text-lg">
            <span>
              <b className="font-semibold">{e.org}</b>
              <span className="text-muted">, {e.role}</span>
            </span>
            <span className="text-muted">{e.period}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
