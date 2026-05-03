export function Footer() {
  return (
    <footer className="border-t border-border bg-grid py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground sm:flex-row">
        <div>© {new Date().getFullYear()} Mary Chen. All rights reserved.</div>
        <div className="flex gap-5">
          <a href="mailto:hello@example.com" className="hover:text-foreground">Email</a>
          <a href="https://www.linkedin.com/in/mary-chen-27272b327" className="hover:text-foreground">LinkedIn</a>
          <a href="#" className="hover:text-foreground">Dribbble</a>
        </div>
      </div>
    </footer>
  );
}
