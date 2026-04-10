import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

interface FooterProps {
  lang: Lang
}

export default function Footer({ lang }: FooterProps) {
  const socials = [
    { label: 'Instagram', href: '#' },
    { label: 'Pinterest', href: '#' },
    { label: 'Twitter', href: '#' },
  ]

  return (
    <footer className="relative pt-20 pb-10 px-8 md:px-16 border-t border-cream/[0.03]">
      <div className="max-w-7xl mx-auto">
        {/* Main row */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-20">
          {/* Logo */}
          <div className="flex flex-col gap-4">
            <a href={lang === 'pt' ? '/' : `/${lang}/`} className="font-logo text-2xl font-medium tracking-[0.08em] uppercase">
              <span className="text-gradient-gold">ETHEREAL</span>
            </a>
            <p className="font-body text-[11px] text-cream/20 max-w-xs leading-relaxed">
              {t('footer.made', lang)}
            </p>
          </div>

          {/* Nav */}
          <div className="grid grid-cols-2 gap-x-20 gap-y-4">
            {['Collections', 'Atelier', 'Heritage', 'Editorial', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="nav-link font-body text-[11px] text-cream/20 hover:text-gold-light transition-colors duration-400"
                data-cursor-hover
              >
                {item}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-2 text-right">
            <span className="font-body text-[11px] text-cream/20">atelier@ethereal.com</span>
            <span className="font-body text-[11px] text-cream/15">Paris, France</span>
          </div>
        </div>

        {/* Social */}
        <div className="flex items-center justify-center gap-8 mb-12">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              className="font-body text-[10px] tracking-[0.3em] uppercase text-cream/15 hover:text-gold transition-colors duration-400"
              data-cursor-hover
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Bottom */}
        <div className="divider-gold mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <span className="font-body text-[10px] text-cream/10">
            {t('footer.rights', lang)}
          </span>
          <span className="font-body text-[9px] tracking-[0.4em] uppercase text-cream/8">
            Design & Development by ETHEREAL
          </span>
        </div>
      </div>
    </footer>
  )
}
