export function SectionLabel({ number }: { number: string }) {
  return (
    <div className="flex items-center gap-3 text-accent">
      <span className="text-lg font-bold">//</span>
      <span className="text-base font-semibold tracking-wider">{number}</span>
      <span className="text-lg font-bold">//</span>
    </div>
  );
}
