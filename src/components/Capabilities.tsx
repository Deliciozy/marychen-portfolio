import { SectionLabel } from "./SectionLabel";

const items = [
  {
    title: "Captain",
    sub: "Turning separated groups into stronger teams.",
    body:
      "I naturally step up when a team needs direction. My system-oriented mindset allows me to design structures that keep collaboration efficient and push the whole team toward its goals.",
  },
  {
    title: "Guardian",
    sub: "Raising the bar through responsibility and detail.",
    body:
      "I'm known for taking full responsibility and holding myself to high standards. I can always notice the small details other people miss, ensuring quality in every delivery.",
  },
  {
    title: "Explorer",
    sub: "Openness as a path to stronger design.",
    body:
      "I embrace every opportunity to learn, treating both praise and critique as fuel for growth. I'm curious about how others think, seeking different perspectives to complement my own.",
  },
];

export function Capabilities() {
  return (
    <section id="about" className="bg-grid py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel number="01" />
        <h2 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl">Capabilities</h2>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <div
              key={it.title}
              className="rounded-3xl border border-border bg-card p-8 transition-transform hover:-translate-y-1"
            >
              <h3 className="text-2xl font-semibold">{it.title}</h3>
              <p className="mt-3 text-base font-medium text-muted-foreground">{it.sub}</p>
              <div className="my-6 h-px bg-border" />
              <p className="text-sm leading-relaxed text-muted-foreground">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
