export type Lang = 'pt' | 'en'
export const defaultLang: Lang = 'pt'

type TranslationValue = string | Array<Record<string, string>>

const translations: Record<Lang, Record<string, TranslationValue>> = {
  en: {
    // Nav
    'nav.hero': 'Hero',
    'nav.collections': 'Collections',
    'nav.atelier': 'Atelier',
    'nav.heritage': 'Heritage',
    'nav.editorial': 'Editorial',
    'nav.contact': 'Contact',
    'nav.lang': 'PT',

    // Preloader
    'preloader.entering': 'ENTERING THE MAISON',

    // Hero
    'hero.tagline': 'Haute Couture',
    'hero.title1': 'Where Fabric',
    'hero.title2': 'Becomes Art',
    'hero.subtitle': 'Crafting timeless silhouettes since 1907',
    'hero.cta': 'Discover the Collection',
    'hero.scroll': 'Scroll to explore',

    // Marquee
    'marquee.text': 'ETHEREAL — HAUTE COUTURE — PARIS — MILAN — TOKYO — NEW YORK — LONDON —',

    // Collections
    'collections.tag': '[ COLLECTIONS ]',
    'collections.title': 'Current Season',
    'collections.subtitle': 'Each piece is a dialogue between heritage craftsmanship and contemporary vision.',
    'collections.viewAll': 'View full collection',
    'collections.items': [
      {
        title: 'Nocturne',
        category: 'Autumn/Winter 2025',
        description: 'Draped silks and structured wool blends inspired by the architecture of twilight.',
      },
      {
        title: 'Lumière',
        category: 'Spring/Summer 2025',
        description: 'Translucent organza and hand-embroidered details that capture the essence of light.',
      },
      {
        title: 'Terra',
        category: 'Resort 2025',
        description: 'Natural linens and earth-toned cashmeres reflecting the raw beauty of landscape.',
      },
      {
        title: 'Silhouette',
        category: 'Pre-Fall 2025',
        description: 'Minimalist tailoring and sculptural forms that redefine the modern wardrobe.',
      },
    ],

    // Atelier
    'atelier.tag': '[ THE ATELIER ]',
    'atelier.title': 'Crafted by Hand',
    'atelier.description': 'Every stitch tells a story. Our atelier in Paris brings together master artisans who transform the finest fabrics into wearable works of art.',
    'atelier.text1': 'With over three decades of expertise, our maison merges traditional couture techniques with a bold, contemporary sensibility — creating garments that transcend seasons and trends.',
    'atelier.text2': 'From hand-pleated silk to precision-cut wool, each piece undergoes an average of 200 hours of meticulous handwork, ensuring that every detail meets the exacting standards of haute couture.',
    'atelier.stats': [
      { number: '200+', label: 'Hours Per Piece' },
      { number: '37', label: 'Master Artisans' },
      { number: '1907', label: 'Founded' },
    ],

    // Heritage
    'heritage.tag': '[ HERITAGE ]',
    'heritage.title': 'A Legacy of Elegance',
    'heritage.text1': 'Founded in Paris by Isabelle Moreau, Ethereal was born from a singular vision: to create garments that exist at the intersection of art and fashion.',
    'heritage.text2': 'From our first collection shown in a converted chapel to dressing some of the world\'s most discerning clients, our journey has been defined by an unwavering commitment to beauty, quality, and the transformative power of clothing.',
    'heritage.quote': '"Fashion fades, but style is eternal. We don\'t follow trends — we create legacies."',
    'heritage.quoteAuthor': '— Isabelle Moreau, Founder',

    // Editorial
    'editorial.tag': '[ EDITORIAL ]',
    'editorial.title': 'The Lookbook',
    'editorial.subtitle': 'Behind the seams — a visual journey through our latest editorial.',
    'editorial.items': [
      { title: 'The Velvet Hour', category: 'A/W 2025 Campaign' },
      { title: 'Golden Thread', category: 'Atelier Series' },
      { title: 'Ephemeral', category: 'S/S 2025 Editorial' },
      { title: 'Drape Study', category: 'Craftsmanship' },
      { title: 'Noir et Or', category: 'Evening Collection' },
      { title: 'Métier', category: 'Behind the Scenes' },
    ],

    // Contact
    'contact.tag': '[ RENDEZ-VOUS ]',
    'contact.title': 'Book a Private Appointment',
    'contact.subtitle': 'Experience the collection in our private salon. By appointment only.',
    'contact.placeholder': 'your@email.com',
    'contact.cta': 'Request Appointment',

    // Footer
    'footer.made': 'Crafted with obsession in Paris. Every thread, every stitch, every pixel.',
    'footer.rights': '© 2025 Ethereal. All rights reserved.',
  },

  pt: {
    // Nav
    'nav.hero': 'Início',
    'nav.collections': 'Coleções',
    'nav.atelier': 'Ateliê',
    'nav.heritage': 'Legado',
    'nav.editorial': 'Editorial',
    'nav.contact': 'Contato',
    'nav.lang': 'EN',

    // Preloader
    'preloader.entering': 'ENTRANDO NA MAISON',

    // Hero
    'hero.tagline': 'Haute Couture',
    'hero.title1': 'Onde o Tecido',
    'hero.title2': 'Se Torna Arte',
    'hero.subtitle': 'Criando silhuetas atemporais desde 1907',
    'hero.cta': 'Descubra a Coleção',
    'hero.scroll': 'Role para explorar',

    // Marquee
    'marquee.text': 'ETHEREAL — HAUTE COUTURE — PARIS — MILÃO — TÓQUIO — NOVA YORK — LONDRES —',

    // Collections
    'collections.tag': '[ COLEÇÕES ]',
    'collections.title': 'Temporada Atual',
    'collections.subtitle': 'Cada peça é um diálogo entre o artesanato tradicional e a visão contemporânea.',
    'collections.viewAll': 'Ver coleção completa',
    'collections.items': [
      {
        title: 'Nocturne',
        category: 'Outono/Inverno 2025',
        description: 'Sedas drapeadas e misturas de lã estruturada inspiradas na arquitetura do crepúsculo.',
      },
      {
        title: 'Lumière',
        category: 'Primavera/Verão 2025',
        description: 'Organza translúcida e detalhes bordados à mão que capturam a essência da luz.',
      },
      {
        title: 'Terra',
        category: 'Resort 2025',
        description: 'Linhos naturais e caxemiras em tons terrosos refletindo a beleza bruta da paisagem.',
      },
      {
        title: 'Silhouette',
        category: 'Pré-Outono 2025',
        description: 'Alfaiataria minimalista e formas escultóricas que redefinem o guarda-roupa moderno.',
      },
    ],

    // Atelier
    'atelier.tag': '[ O ATELIÊ ]',
    'atelier.title': 'Feito à Mão',
    'atelier.description': 'Cada ponto conta uma história. Nosso ateliê em Paris reúne mestres artesãos que transformam os mais finos tecidos em obras de arte vestíveis.',
    'atelier.text1': 'Com mais de um século de expertise, nossa maison mescla técnicas tradicionais de costura com uma sensibilidade ousada e contemporânea — criando peças que transcendem estações e tendências.',
    'atelier.text2': 'De seda plissada à mão a lã cortada com precisão, cada peça passa por uma média de 200 horas de trabalho manual meticuloso, garantindo que cada detalhe atenda aos padrões exigentes da haute couture.',
    'atelier.stats': [
      { number: '200+', label: 'Horas Por Peça' },
      { number: '37', label: 'Mestres Artesãos' },
      { number: '1907', label: 'Fundação' },
    ],

    // Heritage
    'heritage.tag': '[ LEGADO ]',
    'heritage.title': 'Um Legado de Elegância',
    'heritage.text1': 'Fundada em Paris por Isabelle Moreau, a Ethereal nasceu de uma visão singular: criar peças que existem na intersecção entre arte e moda.',
    'heritage.text2': 'Da nossa primeira coleção apresentada em uma capela convertida até vestir alguns dos clientes mais exigentes do mundo, nossa jornada foi definida por um compromisso inabalável com a beleza, qualidade e o poder transformador da roupa.',
    'heritage.quote': '"A moda passa, mas o estilo é eterno. Não seguimos tendências — criamos legados."',
    'heritage.quoteAuthor': '— Isabelle Moreau, Fundadora',

    // Editorial
    'editorial.tag': '[ EDITORIAL ]',
    'editorial.title': 'O Lookbook',
    'editorial.subtitle': 'Por trás das costuras — uma jornada visual pela nossa última editorial.',
    'editorial.items': [
      { title: 'The Velvet Hour', category: 'Campanha O/I 2025' },
      { title: 'Golden Thread', category: 'Série Ateliê' },
      { title: 'Ephemeral', category: 'Editorial P/V 2025' },
      { title: 'Drape Study', category: 'Artesanato' },
      { title: 'Noir et Or', category: 'Coleção Noite' },
      { title: 'Métier', category: 'Bastidores' },
    ],

    // Contact
    'contact.tag': '[ RENDEZ-VOUS ]',
    'contact.title': 'Agende uma Consulta Privada',
    'contact.subtitle': 'Experimente a coleção em nosso salão privado. Somente com agendamento.',
    'contact.placeholder': 'seu@email.com',
    'contact.cta': 'Solicitar Agendamento',

    // Footer
    'footer.made': 'Criado com obsessão em Paris. Cada fio, cada ponto, cada pixel.',
    'footer.rights': '© 2025 Ethereal. Todos os direitos reservados.',
  },
}

export function t(key: string, lang: Lang): TranslationValue {
  return translations[lang]?.[key] ?? translations[defaultLang]?.[key] ?? key
}
