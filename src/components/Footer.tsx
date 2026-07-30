import { Cpu, Instagram, Send } from "lucide-react";

const links = [
  { label: "Главная", href: "#glavnaya" },
  { label: "Каталог", href: "#katalog" },
  { label: "Акция", href: "#promo" },
  { label: "О нас", href: "#o-nas" },
  { label: "Отзывы", href: "#otzyvy" },
  { label: "Контакты", href: "#kontakty" },
] as const;

function VkIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.745-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.678.847 2.05 2.27 3.845 2.862 3.845.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.135.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.17-.339.458-.508.78-.508h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.339.559-.474.813 0 1.456.339.474 1.456 1.456 1.744 1.913.373.525.424.949-.102.949z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-slate-deep px-4 py-14 text-frost md:px-8">
      <p
        className="pointer-events-none absolute -right-6 bottom-0 select-none font-display text-[clamp(2.5rem,10vw,6rem)] font-extrabold leading-none text-white/[0.03]"
        aria-hidden
      >
        front-dev
      </p>

      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="flex items-center gap-2 font-display text-xl font-bold text-white">
            <Cpu className="size-6 text-accent" aria-hidden />
            TechPoint
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-muted">
            Вымышленный магазин для портфолио. Контакты и товары не реальны;
            оформление — учебный проект.
          </p>
        </div>

        <nav
          className="flex flex-wrap gap-x-8 gap-y-3"
          aria-label="Нижняя навигация"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-slate-muted transition hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 text-slate-muted transition hover:border-accent/40 hover:text-accent"
            aria-label="Instagram"
          >
            <Instagram className="size-5" />
          </a>
          <a
            href="https://t.me"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 text-slate-muted transition hover:border-accent/40 hover:text-accent"
            aria-label="Telegram"
          >
            <Send className="size-5" />
          </a>
          <a
            href="https://vk.com"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 text-slate-muted transition hover:border-accent/40 hover:text-accent"
            aria-label="ВКонтакте"
          >
            <VkIcon className="size-5" />
          </a>
        </div>
      </div>

      <div className="relative mx-auto mt-12 max-w-6xl border-t border-white/10 pt-8">
        <p className="text-center text-xs text-slate-muted md:text-left">
          © {new Date().getFullYear()} TechPoint · демо-лендинг
        </p>
        <p className="mt-2 text-center text-[11px] font-medium tracking-wide text-slate-muted/80 md:text-left">
          Разработка: <span className="text-accent/90">front-dev</span>
          <span className="mx-2 text-white/20">·</span>
          <span className="text-white/35">Designed by front-dev</span>
        </p>
      </div>
    </footer>
  );
}
