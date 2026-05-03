import heroImg from "@/assets/hero.png";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-grid pt-32 pb-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <div className="mb-6 flex items-center gap-2 text-accent">
            <span className="font-bold">//</span>
            <span className="text-lg">Hi, I'm Mary</span>
            <span className="font-bold">//</span>
          </div>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            Strength In Leading,
            <br />
            Trust In Details,
            <br />
            Openness In Growth
          </h1>

          <div className="mt-16">
            <div className="mb-4 text-sm text-muted-foreground">Worked on :</div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 text-xl font-semibold text-muted-foreground/90">
              <span>Baidu</span>
              <span>Autoark</span>
              <span>GIX</span>
              <span>UW</span>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-border shadow-2xl">
            <img src={heroImg} alt="Mary Chen portrait" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
