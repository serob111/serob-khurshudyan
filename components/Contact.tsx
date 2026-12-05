import { profile } from "@/lib/data";
import CopyEmailButton from "@/components/CopyEmailButton";
import ContactForm from "@/components/ContactForm";

const row = "flex items-center justify-between gap-3 rounded-xl border border-line bg-canvas px-[18px] py-4 text-base text-ink";
const pill =
  "flex-1 rounded-xl border border-line bg-canvas px-3 py-3.5 text-center text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5";

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-6 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-[1240px] items-start gap-14 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-[72px] lg:pt-28">
        <div>
          <h2 className="text-4xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-6xl">Tell me what you&apos;re building.</h2>
          <p className="mt-5 max-w-[440px] text-lg leading-relaxed text-muted sm:text-[19px]">
            Payments, AI features or a backend that needs to hold up. I reply within a day.
          </p>

          <div className="mt-9 flex max-w-[440px] flex-col gap-2.5">
            <CopyEmailButton
              className={`${row} w-full cursor-pointer text-left transition-colors hover:border-accent`}
              idle={
                <>
                  <span className="truncate">{profile.email}</span>
                  <span className="text-sm text-muted">Copy</span>
                </>
              }
              copied={
                <>
                  <span className="truncate">{profile.email}</span>
                  <span className="text-sm text-[#12A150]">Copied</span>
                </>
              }
            />
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className={`${row} transition-colors hover:border-accent`}>
              <span>{profile.phone}</span>
              <span className="text-sm text-muted">Call</span>
            </a>
            <div className={row}>
              <span>{profile.location}</span>
              <span className="text-sm text-muted">{profile.timezone}</span>
            </div>
            <div className="flex gap-2.5">
              <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className={pill}>
                LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer noopener" className={pill}>
                GitHub
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-[20px] border border-line bg-canvas p-6 shadow-[0_40px_80px_-50px_rgba(10,22,51,.35)] sm:p-9">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
