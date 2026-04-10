import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

interface FooterProps {
  lang: Lang
}

export default function Footer({ lang }: FooterProps) {
  return (
    <footer className="relative pt-24 pb-8 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        {/* Thin gold line */}
        <div className="h-px bg-gold/[0.06] mb-16" />

        <div className="flex flex-col md:flex-row items-start justify-between gap-16 mb-24">
          {/* Brand */}
          <div>
            <a
              href={lang === 'pt' ? '/' : `/${lang}/`}
              className="font-accent text-lg tracking-[0.15em] uppercase text-ivory/30 hover:text-gold/50 transition-colors duration-500"
              data-cursor-hover
            >
              Ethereal
            </a>
            <p className="mt-3 font-body text-[10px] text-ivory/10 max-w-[200px] leading-relaxed">
              {t('footer.made', lang)}
            </p>
          </div>

          {/* Social — horizontal, minimal */}
          <div className="flex gap-8">
            {['Instagram', 'Pinterest'].map((s) => (
              <a
                key={s}
                href="#"
                className="font-body text-[9px] tracking-[0.3em] uppercase text-ivory/8 hover:text-gold/40 transition-colors duration-500"
                data-cursor-hover
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-end justify-between gap-2">
          <span className="font-body text-[9px] text-ivory/6">
            {t('footer.rights', lang)}
          </span>
          <span className="font-body text-[8px] tracking-[0.4em] uppercase text-ivory/4">
            MMXXV
          </span>
        </div>
      </div>
    </footer>
  )
}
