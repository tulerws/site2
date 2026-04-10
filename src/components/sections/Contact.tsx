import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Lang } from '../../i18n/translations'
import { t } from '../../i18n/translations'

gsap.registerPlugin(ScrollTrigger)

interface ContactProps {
  lang: Lang
}

export default function Contact({ lang }: ContactProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    })

    tl.fromTo(titleRef.current, { y: 60, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
    })

    tl.fromTo(formRef.current, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
    }, '-=0.6')
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-40 md:py-56 px-8 md:px-16 overflow-hidden"
    >
      <div data-speed="-0.1" className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gold/[0.015] rounded-full blur-[250px]" />

      <div className="max-w-3xl mx-auto text-center">
        {/* Tag */}
        <p className="font-body text-[10px] tracking-[0.5em] uppercase text-gold/25 mb-12">
          {t('contact.tag', lang)}
        </p>

        {/* Title */}
        <h2
          ref={titleRef}
          className="font-display text-3xl md:text-5xl lg:text-6xl font-light text-cream/90 italic leading-tight opacity-0 scramble-title"
        >
          {t('contact.title', lang)}
        </h2>

        <p className="mt-6 font-body text-sm text-cream/25 leading-relaxed max-w-md mx-auto">
          {t('contact.subtitle', lang)}
        </p>

        {/* Form */}
        <form
          ref={formRef}
          className="mt-14 flex flex-col sm:flex-row items-center gap-4 justify-center opacity-0"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('contact.placeholder', lang) as string}
            className="w-full sm:w-80 bg-transparent border-b border-cream/10 focus:border-gold/30 px-4 py-4 font-body text-sm text-cream/60 placeholder:text-cream/15 outline-none transition-colors duration-400"
          />
          <button
            type="submit"
            className="magnetic-btn font-body text-[10px] tracking-[0.3em] uppercase text-gold border border-gold/20 hover:border-gold/40 hover:bg-gold/5 px-10 py-4 transition-all duration-500 whitespace-nowrap"
            data-cursor-hover
          >
            {t('contact.cta', lang)}
          </button>
        </form>
      </div>
    </section>
  )
}
