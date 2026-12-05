import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-6 pb-10 text-[15px] text-muted sm:px-10">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with Next.js</p>
      </div>
    </footer>
  );
}
