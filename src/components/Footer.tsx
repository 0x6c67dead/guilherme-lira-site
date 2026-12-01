export function Footer() {
  return (
    <footer className="border-t border-(--color-border) px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-1 text-center text-xs text-(--color-ink-muted)">
        <p>
          Feito por <span className="font-mono text-(--color-crab)">CrabG</span> — do mangue de Pernambuco 🦀
        </p>
        <p>© {new Date().getFullYear()} Guilherme Lira. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
