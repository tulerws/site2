import { useState } from 'react'
import type { Lang } from '../i18n/translations'

// UI
import Preloader from './ui/Preloader'
import CustomCursor from './ui/CustomCursor'
import SmoothScroll from './ui/SmoothScroll'
import ContextualNav from './ui/ContextualNav'
import CurtainReveal from './ui/CurtainReveal'

// Sections
import Hero from './sections/Hero'
import Collections from './sections/Collections'
import Atelier from './sections/Atelier'
import Heritage from './sections/Heritage'
import Editorial from './sections/Editorial'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

// Hooks
import useParallaxLayers from '../hooks/useParallaxLayers'

interface AppProps {
  lang: Lang
}

export default function App({ lang }: AppProps) {
  const [preloaderDone, setPreloaderDone] = useState(false)

  useParallaxLayers()

  return (
    <>
      <Preloader onComplete={() => setPreloaderDone(true)} />
      <CustomCursor />

      <SmoothScroll>
        <ContextualNav lang={lang} />

        <Hero lang={lang} />

        <CurtainReveal mode="vertical">
          <Collections lang={lang} />
        </CurtainReveal>

        <CurtainReveal mode="horizontal">
          <Atelier lang={lang} />
        </CurtainReveal>

        <Heritage lang={lang} />

        <CurtainReveal mode="diagonal">
          <Editorial lang={lang} />
        </CurtainReveal>

        <Contact lang={lang} />
        <Footer lang={lang} />
      </SmoothScroll>
    </>
  )
}
