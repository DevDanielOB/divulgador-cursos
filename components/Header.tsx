import { Menu } from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { label: 'Cursos', href: '#cursos' },
  { label: 'Vagas', href: '#vagas' },
  { label: 'Servicos', href: '#servicos' },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#inicio" className="text-lg font-bold text-ink sm:text-xl">
          Conecta Aparecida
        </a>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-700 sm:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-community-green">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 sm:hidden"
          aria-label="Abrir menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <Menu size={20} />
        </button>
      </div>

      {isOpen ? (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 sm:hidden">
          <div className="mx-auto grid max-w-6xl gap-2">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-community-mint hover:text-community-green"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
