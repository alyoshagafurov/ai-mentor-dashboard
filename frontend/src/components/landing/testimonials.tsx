import { Reveal } from "@/components/shared/reveal";
import { initials } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "AI Mentor replaced three tools for me. The dashboard alone is worth it — it actually makes me want to log in.",
    name: "Sarah Chen",
    role: "Staff Engineer, Vercel",
    color: "#7c5cff",
  },
  {
    quote:
      "The streaming chat feels instant and the design is unreasonably good. This looks like a $50M startup.",
    name: "Marcus Webb",
    role: "Founder, Indie Hackers",
    color: "#19b6c9",
  },
  {
    quote:
      "I've shipped products for a decade. The attention to detail here is Linear-level. Genuinely impressed.",
    name: "Aisha Patel",
    role: "Product Lead, Notion",
    color: "#f25fb0",
  },
  {
    quote:
      "Onboarded my whole team in a day. The admin analytics give me exactly what I need at a glance.",
    name: "David Kim",
    role: "Eng Manager, Stripe",
    color: "#f5a524",
  },
  {
    quote:
      "My coding velocity doubled. Having a mentor that remembers context across sessions is a game changer.",
    name: "Elena Rossi",
    role: "Senior Dev, Framer",
    color: "#5b8def",
  },
  {
    quote:
      "The glassmorphism, the typography, the motion — everything just feels expensive and considered.",
    name: "Tom Nguyen",
    role: "Design Eng, Raycast",
    color: "#34d399",
  },
];

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="w-[22rem] shrink-0 rounded-2xl border border-border bg-card/50 p-6 backdrop-blur-sm">
      <blockquote className="text-sm leading-relaxed text-foreground/90">
        “{t.quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          className="grid size-10 place-items-center rounded-full text-xs font-semibold text-white"
          style={{ background: t.color }}
        >
          {initials(t.name)}
        </span>
        <div>
          <p className="text-sm font-medium">{t.name}</p>
          <p className="text-xs text-muted-foreground">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

function Row({ reverse }: { reverse?: boolean }) {
  const row = reverse ? [...testimonials].reverse() : testimonials;
  return (
    <div className="mask-fade-x flex overflow-hidden">
      <div
        className="flex shrink-0 gap-5 pr-5"
        style={{
          animation: `marquee 38s linear infinite${reverse ? " reverse" : ""}`,
        }}
      >
        {[...row, ...row].map((t, i) => (
          <Card key={i} t={t} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 overflow-hidden py-24">
      <Reveal className="mx-auto max-w-2xl px-4 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-primary">
          Loved by builders
        </p>
        <h2 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
          Don&apos;t take our word for it
        </h2>
        <p className="mt-4 text-balance text-lg text-muted-foreground">
          Join thousands of engineers, founders, and designers who grow with AI
          Mentor every day.
        </p>
      </Reveal>

      <div className="mt-14 flex flex-col gap-5">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
