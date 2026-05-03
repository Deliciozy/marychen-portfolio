import { SectionLabel } from "./SectionLabel";
import agentImg from "@/assets/agent-studio.png";
import automindImg from "@/assets/automind.png";
import pathyImg from "@/assets/pathy.png";

type Stat = { label: string; value: string };
type Project = {
  title: string;
  desc: string;
  img: string;
  stats: Stat[];
};

const projects: Project[] = [
  {
    title: "Agent Studio",
    desc: "An intelligent knowledge management platform that helps you effortlessly organize and access vast information resources.",
    img: agentImg,
    stats: [
      { label: "Research Efficiency Improvement", value: "90%" },
      { label: "Companies Onboard", value: "200+" },
      { label: "User Onboarded within 2 months", value: "2,000+" },
    ],
  },
  {
    title: "Automind.ai",
    desc: "An intelligent knowledge management platform that helps you effortlessly organize and access vast information resources.",
    img: automindImg,
    stats: [
      { label: "Users Joined Waiting list in 5 Days", value: "2,000+" },
      { label: "Users Joined Official Discord Channel", value: "5,000+" },
      { label: "First Day Landing Page Views", value: "1,600+" },
    ],
  },
  {
    title: "Pathy Travel",
    desc: "Plan your trip the smart way — fast, simple, and perfectly organized from start to finish.",
    img: pathyImg,
    stats: [
      { label: "User Satisfaction", value: "90%" },
      { label: "Task Success Rate", value: "100%" },
    ],
  },
];

export function Projects() {
  return (
    <section id="works" className="bg-grid py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel number="03" />
        <h2 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl">My Projects</h2>

        <div className="mt-16 space-y-24">
          {projects.map((p) => (
            <article key={p.title} className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
              <a
                href="#"
                className="group relative block overflow-hidden rounded-3xl border border-border bg-card"
              >
                <img
                  src={p.img}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-col justify-center">
                <h3 className="text-3xl font-semibold md:text-4xl">{p.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
                <div className="mt-8">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium transition-colors hover:bg-muted"
                  >
                    View case
                    <span aria-hidden>→</span>
                  </a>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {p.stats.map((s) => (
                    <div key={s.label}>
                      <div className="mb-2 flex items-center gap-2 text-accent">
                        <span className="font-bold">//</span>
                      </div>
                      <div className="text-xs leading-snug text-muted-foreground">{s.label}</div>
                      <div className="mt-2 text-3xl font-bold tracking-tight">{s.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
