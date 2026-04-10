import { useState } from 'react'
import type { Lang } from '../i18n/translations'
import { t } from '../i18n/translations'

// UI
import Preloader from './ui/Preloader'
import CustomCursor from './ui/CustomCursor'
import NoiseOverlay from './ui/NoiseOverlay'
import SmoothScroll from './ui/SmoothScroll'
import Marquee from './ui/Marquee'
import Navbar from './ui/Navbar'
import SectionReveal from './ui/SectionReveal'

// Sections
import Hero from './sections/Hero'
import Collections from './sections/Collections'
import Atelier from './sections/Atelier'
import Heritage from './sections/Heritage'
import Editorial from './sections/Editorial'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

// Hooks
import useTextScramble from '../hooks/useTextScramble'
import useMagneticButtons from '../hooks/useMagneticButtons'
import useParallaxLayers from '../hooks/useParallaxLayers'

interface AppProps {
  lang: Lang
}

export default function App({ lang }: AppProps) {
  const [preloaderDone, setPreloaderDone] = useState(false)

  useTextScramble()
  useMagneticButtons()
  useParallaxLayers()

  return (
    <>
      <Preloader lang={lang} onComplete={() => setPreloaderDone(true)} />
      <CustomCursor />
      <NoiseOverlay />

      <SmoothScroll>
        <Navbar lang={lang} />
        <Hero lang={lang} />

        <Marquee text={t('marquee.text', lang) as string} />

        <SectionReveal mode="clip">
          <Collections lang={lang} />
        </SectionReveal>

        <Marquee text={t('marquee.text', lang) as string} direction="right" />

        <SectionReveal mode="fade">
          <Atelier lang={lang} />
        </SectionReveal>

        <Heritage lang={lang} />

        <SectionReveal mode="slide">
          <Editorial lang={lang} />
        </SectionReveal>

        <Contact lang={lang} />
        <Footer lang={lang} />
      </SmoothScroll>
    </>
  )
}
