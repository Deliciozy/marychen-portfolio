export function Nav() {
  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#top" className="rounded-full border border-border bg-card/60 px-5 py-2 text-sm font-medium tracking-wide backdrop-blur-md">
          Mary&nbsp;&nbsp;Chen
        </a>
        <nav className="rounded-full border border-border bg-card/60 px-2 py-2 backdrop-blur-md">
          <ul className="flex items-center gap-1 text-sm">
            {[
              { label: "Works", href: "#works" },
              { label: "About me", href: "#about" },
              { label: "Resume", href: "#resume" },
            ].map((i) => (
              <li key={i.label}>
                <a href={i.href} className="rounded-full px-4 py-2 transition-colors hover:bg-muted">
                  {i.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
