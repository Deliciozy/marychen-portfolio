import { SectionLabel } from "./SectionLabel";
import teamImg from "@/assets/team.png";
import zhejia from "@/assets/zhejia.png";
import samual from "@/assets/samual.png";
import gina from "@/assets/gina.png";
import jie from "@/assets/jie.png";

type Review = { quote: string; name: string; role: string; avatar: string };

const reviews: Review[] = [
  {
    quote:
      "You've got a real knack for adapting and working with the team, which is so important for any experienced professional. I feel totally comfortable letting you take the lead on a project, because I trust you'll coordinate everyone, keep things on track, and deliver a good design on time.",
    name: "Zhejia Zhang",
    role: "UX Lead of Baidu",
    avatar: zhejia,
  },
  {
    quote:
      "We've been always holding you to full-time designer standards because I see both your skills and your potential.",
    name: "Samual Zeng",
    role: "Founder & CEO of Autoark",
    avatar: samual,
  },
  {
    quote:
      "I really admire how you always reflect on and build from your work—it's clear why you ended up as our team leader.",
    name: "Gina Lin",
    role: "Team Member",
    avatar: gina,
  },
  {
    quote:
      "The main reason I decided to hire you wasn't just because of your design skills. What really stood out was your seriousness, sense of responsibility, and the drive you bring to learning. That determination made me see just how much potential you have to grow in the future.",
    name: "Jie Li",
    role: "Product Director of Autoark",
    avatar: jie,
  },
];

export function Reviews() {
  return (
    <section id="resume" className="bg-grid py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionLabel number="05" />
        <h2 className="mt-6 text-5xl font-bold tracking-tight md:text-6xl">Reviews</h2>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-card">
            <img src={teamImg} alt="My Team" className="h-full w-full object-cover" />
            <div className="absolute bottom-4 left-4">
              <span className="rounded-full bg-background/90 px-4 py-2 text-sm font-medium backdrop-blur">
                My Team
              </span>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {reviews.map((r) => (
              <div
                key={r.name}
                className="flex flex-col rounded-3xl border border-border bg-card p-6"
              >
                <p className="flex-1 text-sm leading-relaxed text-foreground/90">{r.quote}</p>
                <div className="my-5 h-px bg-border" />
                <div className="flex items-center gap-3">
                  <img
                    src={r.avatar}
                    alt={r.name}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="text-sm font-semibold">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
