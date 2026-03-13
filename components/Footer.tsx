export function Footer() {
  return (
    <footer className="border-t border-slate-800 px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm">
        <p className="text-text-secondary">
          Sironic - Intelligens infrastruktura, megbizhato mernoki kivitelezes.
        </p>
        <p className="font-mono text-xs text-text-secondary">© {new Date().getFullYear()} SIRONIC</p>
      </div>
    </footer>
  );
}
