import { useEffect, useRef, useState, type ReactNode } from 'react'

const base = import.meta.env.BASE_URL
const media = (name: string) => `${base}media/${name}.webp`
const logo = `${base}media/logo.png`
const email = 'mailto:spvisionworks17@gmail.com'
const whatsapp = 'https://wa.me/919773172402?text=Hi%20SP%20Visionworks%21%20I%27d%20like%20to%20discuss%20a%20custom%203D%20print.'

const paths = {
  cube: 'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M8 6h10v10',
  up: 'M12 20V4m-6 6 6-6 6 6',
  gift: 'M3 9h18v4H3zm2 4v8h14v-8M12 9v12m0-12H8a2.5 2.5 0 1 1 2.4-3.3L12 9Zm0 0h4a2.5 2.5 0 1 0-2.4-3.3L12 9Z',
  decor: 'm12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z',
  utility: 'M5 3h14l3 6H2l3-6Zm-2 6v12h18V9M9 13h6',
  miniature: 'M12 3 3 19h18L12 3Zm0 0v10m-9 6 9-6 9 6',
  layers: 'm12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
  target: 'M12 2v4m0 12v4M2 12h4m12 0h4M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  sliders: 'M4 7h16M4 17h16M8 4v6m8 4v6',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm8 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.5-4.5h.01',
  facebook: 'M14 22v-9h3l.5-4H14V7c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v9',
  youtube: 'M21 8a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8Zm-11 1 5 3-5 3V9Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  whatsapp: 'M21 11.5a9 9 0 0 1-13.2 8L3 21l1.5-4.7A9 9 0 1 1 21 11.5ZM8 8c0 4 4 7 7 7l1-2-2-1-1 1c-1-.4-2-1.4-2.5-2.5l1-1-1-2L8 8Z',
  play: 'm9 5 11 7-11 7V5Z',
  skip: 'm4 5 10 7-10 7V5Zm15 0v14',
  sound: 'M3 9h4l5-4v14l-5-4H3ZM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12',
  mute: 'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
} as const
type IconName = keyof typeof paths
function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

const nav = [['Home', 'home'], ['About', 'about'], ['What We Create', 'create'], ['Gallery', 'gallery'], ['Contact', 'contact']]
const categories: { title: string; icon: IconName; copy: string }[] = [
  { title: 'Custom 3D Printed Products', icon: 'cube', copy: 'One-of-a-kind pieces printed to your specifications.' },
  { title: 'Personalized Creations', icon: 'gift', copy: 'Thoughtful gifts and keepsakes made personal.' },
  { title: 'Decorative Products', icon: 'decor', copy: 'Distinctive objects that add character to your space.' },
  { title: 'Utility Products', icon: 'utility', copy: 'Practical prints for the way you live and work.' },
  { title: 'Creative Miniatures', icon: 'miniature', copy: 'Small-scale models packed with expressive detail.' },
]
const products = [
  { name: 'Spiral Vase', type: 'Decorative', image: 'vase', alt: 'Electric blue twisted geometric vase' },
  { name: 'Articulated Dragon', type: 'Creative Miniature', image: 'dragon', alt: 'Coiled orange dragon with articulated segments' },
  { name: 'Desk Organizer', type: 'Utility', image: 'organizer', alt: 'Blue and black slotted desktop organizer' },
  { name: 'Low-Poly Fox', type: 'Creative Miniature', image: 'fox', alt: 'Seated orange fox with angular facets' },
]
const benefits: { title: string; icon: IconName; copy: string }[] = [
  { title: 'Creative Designs', icon: 'decor', copy: 'Distinctive forms that make an idea yours.' },
  { title: 'Made to Order', icon: 'sliders', copy: 'Choose a size, color, and finish that fit.' },
  { title: 'Innovative Printing', icon: 'layers', copy: 'Layer-by-layer fabrication for forms that are hard to make by hand.' },
  { title: 'Attention to Detail', icon: 'target', copy: 'We care about how each piece looks, feels, and fits.' },
]
const socials: { name: string; handle: string; icon: IconName; url: string }[] = [
  { name: 'Instagram', handle: '@sp_visionworks', icon: 'instagram', url: 'https://www.instagram.com/sp_visionworks/' },
  { name: 'Facebook', handle: 'SP Visionworks', icon: 'facebook', url: 'https://www.facebook.com/search/pages/?q=SP%20Visionworks' },
  { name: 'YouTube', handle: '@spvisinworks', icon: 'youtube', url: 'https://www.youtube.com/@spvisinworks' },
  { name: 'Email', handle: 'spvisionworks17@gmail.com', icon: 'mail', url: email },
]
const container = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 py-2 text-sm font-extrabold transition duration-200 motion-safe:hover:-translate-y-0.5'
const primary = `${button} bg-royal text-white shadow-[0_4px_14px_#0754d52b] hover:bg-royal-hover`
const secondary = `${button} border border-brand-orange/70 bg-brand-orange/10 text-orange-light hover:bg-brand-orange hover:text-navy`
const card = 'rounded-xl border border-line bg-panel'

function Brand({ cinematic = false }: { cinematic?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className={`font-display font-bold text-white ${cinematic ? 'text-xl sm:text-3xl' : 'text-base'}`}>SP Visionworks</span>
    : <img src={logo} alt="SP Visionworks" width={1254} height={1254} decoding="async" onError={() => setFailed(true)} className={`block shrink-0 object-contain ${cinematic ? 'size-24 sm:size-32' : 'size-13 sm:size-15'}`} />
}

function Eyebrow({ number, children }: { number: string; children: ReactNode }) {
  return <div className="mb-3 flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[.12em] text-blue-light"><span aria-hidden="true" className="h-px w-5 bg-brand-orange" /><span aria-hidden="true" className="text-copy">{number} /</span>{children}</div>
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.07] tracking-[-.045em] text-white">{children}</h2>
}

function Photo({ name, alt, className, eager = false, onFail }: { name: string; alt: string; className: string; eager?: boolean; onFail?: () => void }) {
  const [failed, setFailed] = useState(false)
  return failed ? <div className={`${className} grid place-content-center gap-2 bg-panel px-4 text-center text-sm text-copy`}><span className="mx-auto text-blue-light"><Icon name="cube" size={30} /></span>Image unavailable</div>
    : <img className={className} src={media(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" onError={() => { setFailed(true); onFail?.() }} />
}

function Printer() {
  const prefersLess = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [intro, setIntro] = useState(() => {
    try { return !prefersLess() && !sessionStorage.getItem('spv-intro-seen') } catch { return !prefersLess() }
  })
  const [sound, setSound] = useState(false)
  const [available, setAvailable] = useState(true)
  const [motion, setMotion] = useState(() => !prefersLess())
  const [run, setRun] = useState(0)
  const [audioMessage, setAudioMessage] = useState('')
  const audio = useRef<AudioContext | null>(null)
  function playSound() {
    try {
      if (!window.AudioContext) throw new Error('Audio unavailable')
      audio.current ??= new AudioContext()
      const ctx = audio.current
      void ctx.resume().catch(() => { setSound(false); setAudioMessage('Sound is unavailable in this browser.') })
      const start = ctx.currentTime
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0.001, start)
      gain.gain.exponentialRampToValueAtTime(0.075, start + .65)
      gain.gain.exponentialRampToValueAtTime(0.001, start + 2.4)
      gain.connect(ctx.destination)
      for (const hz of [55, 83, 110]) {
        const tone = ctx.createOscillator()
        tone.frequency.setValueAtTime(hz, start)
        tone.frequency.exponentialRampToValueAtTime(hz * 2.2, start + 2.4)
        tone.connect(gain)
        tone.start(start)
        tone.stop(start + 2.42)
      }
    } catch { setSound(false); setAudioMessage('Sound is unavailable in this browser.') }
  }
  function finish() {
    setIntro(false)
    try { sessionStorage.setItem('spv-intro-seen', '1') } catch { /* storage is optional */ }
    if (audio.current) void audio.current.suspend().catch(() => {})
  }
  useEffect(() => {
    if (!intro) return
    const timer = window.setTimeout(finish, 6200)
    return () => window.clearTimeout(timer)
  }, [intro, run])
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => { setMotion(!query.matches); if (query.matches) finish() }
    query.addEventListener('change', change)
    return () => { query.removeEventListener('change', change); if (audio.current) void audio.current.close().catch(() => {}) }
  }, [])
  function toggleSound() {
    setAudioMessage('')
    setSound(!sound)
    if (sound) { if (audio.current) void audio.current.suspend().catch(() => {}) }
    else if (intro) playSound()
  }
  function toggleIntro() {
    if (intro) { finish(); return }
    setRun(run + 1)
    setIntro(true)
    if (sound) playSound()
  }
  return <figure className="min-w-0">
    <div className="relative isolate aspect-[5/4] overflow-hidden rounded-xl border border-line bg-deep shadow-xl shadow-deep/55">
      <Photo name="printer" alt="Open-frame 3D printer making an orange spiral vase" className="absolute inset-0 h-full w-full" eager onFail={() => setAvailable(false)} />
      {available && <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className={`absolute left-[41.25%] top-[18.75%] w-[12.27%] ${motion ? 'animate-[print-head_2.8s_ease-in-out_2]' : ''}`} key={run}>
          <img src={media('print-head')} alt="" className="w-full" onError={(e) => { e.currentTarget.hidden = true }} />
          <span className="absolute bottom-[1%] left-1/2 block h-0.5 w-3 -translate-x-1/2 rounded-full bg-orange-light shadow-[0_0_9px_2px_#ff7900]" />
        </div>
        <div className={`absolute left-[39%] top-[32%] h-[35%] w-[18%] rounded-full bg-brand-orange/15 blur-xl ${motion ? 'animate-[heat_2.8s_ease-in-out_2]' : ''}`} />
      </div>}
      {intro && <div key={run} aria-hidden="true" className="absolute inset-0 z-10 overflow-hidden bg-deep/35 animate-[intro-out_6.2s_both]">
        {(['left', 'right'] as const).map(side => <div key={side} className={`absolute inset-y-0 w-1/2 border-royal bg-[repeating-linear-gradient(125deg,var(--color-deep)_0px,var(--color-deep)_12px,var(--color-raised)_14px,var(--color-navy)_32px)] shadow-[0_0_20px_#0754d570] ${side === 'left' ? 'left-0 border-r-2 animate-[gate-left_5s_ease-in-out_both]' : 'right-0 border-l-2 animate-[gate-right_5s_ease-in-out_both]'}`}><div className="absolute inset-x-5 inset-y-[15%] border-y border-line bg-[linear-gradient(130deg,transparent,#0754d52b,transparent)]" /></div>)}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 480" fill="none" preserveAspectRatio="none">
          <path pathLength="1" className="animate-[filament_4.4s_.7s_both] stroke-brand-cyan" d="M0 213c100 0 164 144 232 69 27-30 19-42 68-42" strokeWidth="3" />
          <path pathLength="1" className="animate-[filament_4.4s_.8s_both] stroke-brand-orange" d="M600 266c-99 0-154-143-228-65-22 23-31 39-72 39" strokeWidth="3" />
        </svg>
        <div className="absolute inset-0 grid place-items-center px-4 animate-[brand-in_6.2s_both]"><div className="flex justify-center rounded-lg border border-line bg-navy p-2 shadow-xl"><Brand cinematic /></div></div>
      </div>}
      {available && <div className="absolute top-3 left-3 z-20 inline-flex items-center gap-2 rounded-md border border-line bg-navy px-2.5 py-1.5 text-xs font-extrabold tracking-wider text-white sm:top-4 sm:left-4"><span className="size-1.5 rounded-full bg-brand-orange" /> IN THE STUDIO</div>}
      <div aria-hidden="true" className="absolute right-4 bottom-4 h-4 w-4 border-r border-b border-blue-light/70" />
      <div aria-hidden="true" className="absolute top-4 right-4 h-4 w-4 border-t border-r border-blue-light/70" />
    </div>
    <figcaption className="mt-1 flex flex-wrap items-center justify-between gap-x-2">
      <span className="flex items-center gap-2 text-xs font-bold tracking-[.08em] text-copy"><span aria-hidden="true" className="text-brand-orange">●</span> FDM PRINT DEMO</span>
      {motion && <div className="flex items-center">
        <button type="button" onClick={toggleSound} aria-pressed={sound} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm text-copy hover:text-orange-light"><Icon name={sound ? 'sound' : 'mute'} size={16} /> Sound</button>
        <button type="button" onClick={toggleIntro} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm text-copy hover:text-orange-light"><Icon name={intro ? 'skip' : 'play'} size={16} /> {intro ? 'Skip Intro' : 'Replay Intro'}</button>
      </div>}
      <span className="sr-only" role="status">{audioMessage}</span>
    </figcaption>
  </figure>
}

export default function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('home')
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const galleryTrigger = useRef<HTMLButtonElement | null>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-18% 0px -58% 0px' })
    nav.forEach(([, id]) => { const element = document.getElementById(id); if (element) observer.observe(element) })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (selected !== null && dialog.current && !dialog.current.open) dialog.current.showModal()
  }, [selected])

  return <div className="min-h-screen bg-deep text-copy">
    <a href="#main" className="sr-only z-[60] bg-white px-4 py-3 text-black focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-line bg-navy/95 backdrop-blur-md">
      <div className={`${container} flex min-h-[72px] items-center justify-between gap-4 sm:min-h-20`}>
        <a href="#home" aria-label="SP Visionworks home" className="flex min-h-11 items-center"><Brand /></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} className={`relative inline-flex min-h-11 items-center px-3 text-sm font-semibold transition hover:text-white ${active === id ? 'text-white after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-brand-orange' : 'text-copy'}`}>{label}</a>)}
        </nav>
        <a href="#contact" className={`${primary} hidden sm:inline-flex`}>Start an Order <Icon name="diagonal" size={17} /></a>
        <button ref={menuButton} type="button" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)} className="grid size-11 place-items-center rounded-md border border-line text-white hover:bg-raised lg:hidden"><Icon name={menu ? 'close' : 'menu'} /></button>
      </div>
      <nav hidden={!menu} id="mobile-nav" aria-label="Mobile navigation" className="border-t border-line px-5 pb-3 lg:hidden" onKeyDown={(e) => { if (e.key === 'Escape') { setMenu(false); menuButton.current?.focus() } }}>
        {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => { setMenu(false); document.getElementById(id)?.focus() }} aria-current={active === id ? 'location' : undefined} className="flex min-h-11 items-center px-2 text-sm font-semibold text-copy hover:text-orange-light">{label}</a>)}
      </nav>
    </header>
    <main id="main" tabIndex={-1}>
      <section id="home" tabIndex={-1} className="relative isolate scroll-mt-20 overflow-hidden border-b border-line bg-[radial-gradient(ellipse_at_78%_35%,#0754d53b,transparent_70%),linear-gradient(145deg,var(--color-navy),var(--color-deep))]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#9bbdff13_1px,transparent_1px),linear-gradient(90deg,#9bbdff13_1px,transparent_1px)] bg-[size:54px_54px] [mask-image:linear-gradient(130deg,#000,transparent_70%)]" />
        <div className={`${container} grid items-center gap-8 pt-12 pb-6 sm:pt-16 lg:grid-cols-[.94fr_1.06fr] lg:gap-5 lg:pt-[70px] lg:pb-9`}>
          <div className="relative z-10 lg:pb-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1.5 text-xs font-extrabold tracking-[.14em] text-blue-light"><span className="size-1.5 rounded-full bg-brand-orange" /> 3D PRINTING STUDIO</div>
            <p className="mb-2 text-sm font-bold tracking-[.19em] text-copy">WELCOME TO</p>
            <h1 className="font-display text-[clamp(3rem,8.7vw,7.1rem)] font-bold leading-[.86] tracking-[-.068em] text-white lg:text-[clamp(3.75rem,7.5vw,7.1rem)]">SP VISION<span className="block bg-[linear-gradient(105deg,#b4ccff,#739fff_70%,#538af4)] bg-clip-text pb-[.1em] text-transparent">WORKS</span></h1>
            <p className="mt-4 font-display text-[clamp(1.3rem,2.7vw,2rem)] font-bold leading-tight tracking-[-.035em] text-white">Turning Ideas into 3D Reality.</p>
            <p className="mt-2 text-base text-copy sm:text-lg">Your imagination. Our creativity. Real 3D products.</p>
            <div className="mt-6 flex w-fit max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-md border border-brand-orange/45 bg-brand-orange/8 px-3 py-2 text-xs font-extrabold tracking-wide text-orange-light"><span className="size-1.5 rounded-full bg-brand-orange" /><span>WE ARE NOW AVAILABLE!</span><span className="text-white">NOW ACCEPTING CUSTOM ORDERS.</span></div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={primary}><Icon name="whatsapp" size={19} /> Order on WhatsApp <Icon name="diagonal" size={16} /></a>
              <a href="#gallery" className={secondary}>Explore Gallery <Icon name="arrow" size={17} /></a>
            </div>
          </div>
          <Printer />
        </div>
      </section>
      <section id="about" tabIndex={-1} className="scroll-mt-20 border-b border-line bg-navy">
        <div className={`${container} grid gap-5 py-12 md:grid-cols-[.95fr_1.05fr] md:items-end md:gap-10 lg:py-15`}>
          <div><Eyebrow number="01">About Us</Eyebrow><SectionTitle>From imagination <span className="text-blue-light">to object.</span></SectionTitle></div>
          <p className="max-w-xl text-base leading-relaxed text-copy sm:text-lg">At SP Visionworks, we transform creative ideas into real-world 3D printed products. From personalized creations to decorative and everyday-use items, we bring unique ideas to life through 3D printing.</p>
        </div>
      </section>
      <section id="create" tabIndex={-1} className={`${container} scroll-mt-20 py-14 lg:py-19`}>
        <Eyebrow number="02">Our Capabilities</Eyebrow><SectionTitle>What We Create</SectionTitle>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {categories.map(({ title, icon, copy }, index) => <article className={`${card} relative p-4 sm:p-5`} key={title}><span aria-hidden="true" className="absolute top-5 right-5 text-xs font-bold text-copy">0{index + 1}</span><span className="mb-4 grid size-11 place-items-center rounded-lg border border-royal/65 bg-royal/15 text-blue-light"><Icon name={icon} /></span><h3 className="font-display text-lg font-bold leading-tight text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed">{copy}</p></article>)}
        </div>
      </section>
      <section id="gallery" tabIndex={-1} className="scroll-mt-20 border-y border-line bg-navy">
        <div className={`${container} py-14 lg:py-19`}>
          <div className="flex flex-wrap items-end justify-between gap-3"><div><Eyebrow number="03">Print Showcase</Eyebrow><SectionTitle>Product Gallery</SectionTitle></div><p className="text-sm text-copy">Concept imagery · sample designs</p></div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, index) => <button type="button" key={product.name} onClick={(e) => { galleryTrigger.current = e.currentTarget; setSelected(index) }} aria-haspopup="dialog" className={`${card} group overflow-hidden text-left transition hover:border-blue-light hover:bg-raised`}><div className="overflow-hidden"><Photo name={product.image} alt={product.alt} className="aspect-[3/2] w-full object-cover transition duration-300 motion-safe:group-hover:scale-[1.035]" /></div><span className="flex items-center justify-between gap-2 px-4 py-4"><span><span className="block font-display text-lg font-bold text-white">{product.name}</span><span className="text-sm text-copy">{product.type}</span></span><span className="text-orange-light"><Icon name="diagonal" size={19} /></span></span></button>)}
          </div>
        </div>
      </section>
      <section className={`${container} py-14 lg:py-19`} aria-labelledby="why-heading">
        <Eyebrow number="04">The SP Difference</Eyebrow><div id="why-heading"><SectionTitle>Why Choose Us</SectionTitle></div>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(({ title, icon, copy }) => <article key={title} className="border-t border-line pt-4"><span className="text-blue-light"><Icon name={icon} /></span><h3 className="mt-3 font-display text-lg font-bold text-white">{title}</h3><p className="mt-1 text-sm leading-relaxed">{copy}</p></article>)}</div>
      </section>
      <section id="contact" tabIndex={-1} className="scroll-mt-20 border-y border-line bg-deep">
        <div className={`${container} py-14 lg:py-19`}>
          <div className="grid gap-6 rounded-2xl border border-line bg-[radial-gradient(ellipse_at_95%_0%,#0754d54d,transparent_75%),linear-gradient(130deg,var(--color-panel),var(--color-navy))] p-5 sm:p-8 lg:grid-cols-[1.2fr_auto] lg:items-center lg:p-10">
            <div><Eyebrow number="05">Get in Touch</Eyebrow><SectionTitle>Let’s make it real.</SectionTitle><p className="mt-3 max-w-xl text-base leading-relaxed">Have a sketch, a reference photo, or just an idea? Tell us what you have in mind and we’ll talk about what we can print.</p></div>
            <div className="flex flex-wrap gap-3"><a className={primary} href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={19} /> Chat on WhatsApp</a><a className={secondary} href={email}><Icon name="mail" size={18} /> Email Us</a></div>
          </div>
          <h3 className="mt-8 mb-3 font-display text-xl font-bold text-white">Find us online</h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{socials.map(({ name, handle, icon, url }) => <a key={name} href={url} target={url.startsWith('https:') ? '_blank' : undefined} rel={url.startsWith('https:') ? 'noopener noreferrer' : undefined} className={`${card} group flex min-w-0 items-center gap-3 p-3 transition hover:border-blue-light hover:bg-raised`}><span className="grid size-9 shrink-0 place-items-center rounded-md bg-royal text-white transition group-hover:bg-brand-orange group-hover:text-navy"><Icon name={icon} size={19} /></span><span className="min-w-0"><span className="block text-sm font-bold text-white">{name}</span><span className="block text-sm wrap-anywhere">{handle}</span></span></a>)}</div>
        </div>
      </section>
    </main>
    <footer className="bg-navy">
      <div className={`${container} py-7`}>
        <div className="flex items-center justify-between gap-4"><div className="flex min-w-0 items-center gap-3 sm:gap-4"><a href="#home" aria-label="SP Visionworks home" className="inline-flex min-h-11 shrink-0 items-center"><Brand /></a><p className="text-sm font-semibold text-white">Turning Ideas into 3D Reality.</p></div><a href="#home" className="grid size-11 shrink-0 place-items-center rounded-md border border-line text-blue-light transition hover:border-brand-orange hover:text-orange-light" aria-label="Back to top"><Icon name="up" size={19} /></a></div>
        <div className="mt-5 flex flex-wrap justify-between gap-2 border-t border-line pt-4 text-sm"><p>Your idea. Our creativity. A real creation.</p><p>© {new Date().getFullYear()} SP Visionworks</p></div>
      </div>
    </footer>
    <dialog ref={dialog} aria-labelledby="product-title" onClose={() => { setSelected(null); galleryTrigger.current?.focus() }} onClick={(e) => { if (e.currentTarget === e.target) e.currentTarget.close() }} className="m-auto w-[min(92vw,620px)] max-h-[90dvh] overflow-y-auto rounded-xl border border-line bg-panel text-white backdrop:bg-deep/90">
      {selected !== null && <div className="relative">
        <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close gallery preview" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-md border border-line bg-navy text-white hover:bg-royal"><Icon name="close" size={20} /></button>
        <Photo key={products[selected].image} name={products[selected].image} alt={products[selected].alt} className="aspect-[3/2] max-h-[55dvh] w-full object-cover" />
        <div className="p-5"><h2 id="product-title" className="font-display text-2xl font-bold">{products[selected].name}</h2><p className="mt-1 mb-4 text-sm text-copy">{products[selected].type} · Concept image</p><a className={primary} href={`https://wa.me/919773172402?text=${encodeURIComponent(`Hi SP Visionworks! I'd like to ask about a custom print inspired by the ${products[selected].name}.`)}`} target="_blank" rel="noopener noreferrer">Ask about a similar print <Icon name="diagonal" size={17} /></a></div>
      </div>}
    </dialog>
  </div>
}
