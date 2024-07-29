export function Header({ name }: { name: string }) {
  return (
    <header className="flex items-center justify-between border-b border-sun-ink/10 px-6 py-4">
      <p className="font-serif text-sun-ink">{name}</p>
      <span className="text-xs text-sun-ink/40">Sundry · Peckham</span>
    </header>
  );
}
