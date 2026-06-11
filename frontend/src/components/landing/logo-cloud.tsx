import { Reveal } from "@/components/shared/reveal";

const companies = [
  "Vercel",
  "Linear",
  "Stripe",
  "Notion",
  "Framer",
  "Supabase",
  "Raycast",
];

export function LogoCloud() {
  return (
    <section className="px-4 py-12">
      <Reveal className="mx-auto max-w-5xl text-center">
        <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
          Trusted by ambitious teams worldwide
        </p>
        <div className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-4 md:grid-cols-7">
          {companies.map((c) => (
            <span
              key={c}
              className="text-center text-lg font-semibold text-muted-foreground/60 transition-colors hover:text-foreground"
            >
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
