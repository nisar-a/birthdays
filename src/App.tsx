import { useEffect, useRef, useState, type ChangeEvent, type PointerEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, AudioLines, BookHeart, Check,
  Heart, ImagePlus, Mail, Menu, Mic, Music2, Pause, Play, Scissors,
  Sparkles, Volume2, VolumeX, X,
} from 'lucide-react'
import { config } from './config'

const hearts = ['♡', '✦', '♡', '✧', '❀', '♡']
const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const navLinks = [
  ['Home', 'home'], [`About ${config.nickname}`, 'about'], ['Gifts', 'gifts'], ['Bottle', 'bottle'],
  ['Birthday Cake', 'cake'], ['Reasons', 'reasons'], ['Our Memories', 'memories'],
  ['Love Letter', 'letter'], ['Dua', 'dua'], ['Final Surprise', 'final'],
]

const qualities = [
  ['Beautiful Heart', 'Your heart is one of the most beautiful things about you.', '♡'],
  ['Caring Nature', 'The way you care makes people feel special.', '✿'],
  ['Lovely Smile', 'Your smile has a way of making ordinary moments beautiful.', '☼'],
  ['Kindness', 'Your kindness is something I genuinely admire.', '❋'],
  ['Faith and Values', 'Your faith and the values you carry make you even more special.', '☾'],
  ['Loving Personality', 'You have a beautiful way of making people feel loved.', '♡'],
]

const reasons = [
  'Your beautiful smile.', 'Your caring heart.', 'Your kindness.', 'Your lovely personality.',
  'The happiness you bring.', 'Your faith and values.', 'The way you make ordinary moments special.', 'Simply being you.',
]

const gifts = [
  { title: 'A Little Love', color: 'gift-pink', message: "You're one of the most beautiful blessings in my life. Your presence makes ordinary days feel special, and I hope you always know how much you mean to me." },
  { title: 'A Special Dua', color: 'gift-lavender', message: 'May Allah fill your life with happiness, peace, good health, and endless Barakah. May He protect you, guide you, and grant you everything that is good for you. Ameen.' },
  { title: 'A Promise', color: 'gift-brown', message: 'I promise to appreciate the beautiful person you are, respect your feelings, support your dreams, and always pray for your happiness.' },
]

const letters = [
  { title: "Open When You're Happy", message: 'I hope this happiness stays with you for a long, long time. Your happiness means a lot to me. Keep smiling!' },
  { title: "Open When You're Sad", message: `Hey ${config.nickname}, take a deep breath. It's okay to have difficult days. You don't have to be happy every moment. I hope you remember how special you are. May Allah make everything easier for you. ❤️` },
  { title: 'Open When You Miss Me', message: `Even when we're not together, you're always someone I carry in my thoughts and prayers. Smile, ${config.nickname}. Sending you all my love.` },
  { title: 'Open When You Need Motivation', message: "Never underestimate yourself. You are capable of achieving beautiful things. Keep believing in yourself, keep working towards your dreams, and trust Allah's timing." },
  { title: "Open When You're Having a Difficult Day", message: 'One difficult day doesn’t define your life. Be gentle with yourself. Take your time, stay strong, and remember that better days can come. May Allah give you strength and peace.' },
]

const loveLetter = `My Dearest ${config.nickname},

I wanted to make something different for your birthday. Something that you could open and explore, something that would remind you how special you are.

You are a beautiful person with a kind heart, and I genuinely admire so many things about you.

I may not always have the perfect words to express my feelings, but I hope this little website shows even a small part of what you mean to me.

I wish you happiness in every chapter of your life. May you achieve your dreams, find peace in every situation, and always have reasons to smile.

I hope we continue creating beautiful memories together.

Thank you for being you, ${config.nickname}.

With all my love. ❤️`

const tamilLetter = `என் அன்பான என் அவளுக்காக,

உன் பிறந்தநாளுக்காக ஏதாவது வித்தியாசமாக உருவாக்க வேண்டும் என்று நினைத்தேன். நீ திறந்து பார்த்து ரசிக்கக்கூடிய, உனக்கு எவ்வளவு முக்கியமானவள் என்பதை நினைவூட்டக்கூடிய ஒரு சின்ன உலகம்.

அழகான மனமும் அன்பான குணமும் கொண்டவள் நீ. உன்னிடம் எனக்குப் பிடித்த விஷயங்கள் நிறைய இருக்கின்றன.

என் உணர்வுகளை எப்போதும் சரியான வார்த்தைகளில் சொல்ல முடியாமல் போகலாம். ஆனால் இந்தச் சின்ன இணையதளம் என் அன்பின் ஒரு சிறிய வெளிப்பாடாக இருக்கட்டும்.

உன் வாழ்க்கையின் ஒவ்வொரு அத்தியாயமும் மகிழ்ச்சியால் நிறைந்திருக்கட்டும். உன் கனவுகள் அனைத்தும் நிறைவேறட்டும். எப்போதும் சிரித்துக்கொண்டே இரு, மி.

நாம் இன்னும் பல அழகான நினைவுகளை உருவாக்குவோம் என்று நம்புகிறேன்.

நீ நீயாக இருப்பதற்கு நன்றி, மி.

என்றும் அன்புடன். ❤️`

type GalleryPhoto = { src: string; caption: string; id: string }

function SectionHeading({ eyebrow, title, tamil }: { eyebrow?: string; title: string; tamil?: string }) {
  return <div className="section-heading">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {tamil && <p className="tamil">{tamil}</p>}
    <div className="heading-flourish"><span />♡<span /></div>
  </div>
}

function TypewriterText({ text, className = '' }: { text: string; className?: string }) {
  const [visibleText, setVisibleText] = useState('')

  useEffect(() => {
    let position = 0
    setVisibleText('')
    const timer = window.setInterval(() => {
      position = Math.min(position + 2, text.length)
      setVisibleText(text.slice(0, position))
      if (position >= text.length) window.clearInterval(timer)
    }, 10)
    return () => window.clearInterval(timer)
  }, [text])

  return <p className={`typewriter-text ${className}`} aria-label={text}>{visibleText}<span aria-hidden="true">▍</span></p>
}

function App() {
  const [intro, setIntro] = useState(true)
  const [introDone, setIntroDone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(0)
  const [activeSection, setActiveSection] = useState('home')
  const [portrait, setPortrait] = useState('')
  const [openedGifts, setOpenedGifts] = useState<number[]>([])
  const [dragOrigin, setDragOrigin] = useState<{ index: number; x: number } | null>(null)
  const [bottleOpen, setBottleOpen] = useState(false)
  const [bottleLetter, setBottleLetter] = useState(false)
  const [litCandles, setLitCandles] = useState<number[]>([])
  const [wishMade, setWishMade] = useState(false)
  const [candlesBlown, setCandlesBlown] = useState(false)
  const [cakeCut, setCakeCut] = useState(false)
  const [celebrate, setCelebrate] = useState(false)
  const [selectedLetter, setSelectedLetter] = useState<number | null>(null)
  const [letterOpen, setLetterOpen] = useState(false)
  const [dua, setDua] = useState(false)
  const [finalRevealed, setFinalRevealed] = useState(false)
  const [photos, setPhotos] = useState<GalleryPhoto[]>([])
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [timeline, setTimeline] = useState(config.timeline)
  const [timelineDraft, setTimelineDraft] = useState({ date: '', title: '', note: '' })
  const [musicSource, setMusicSource] = useState('')
  const [voiceSource, setVoiceSource] = useState('')
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [soundEffects, setSoundEffects] = useState(false)
  const [volume, setVolume] = useState(0.65)
  const [musicProgress, setMusicProgress] = useState(0)
  const [showMusic, setShowMusic] = useState(false)
  const [micStatus, setMicStatus] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const voiceRef = useRef<HTMLAudioElement>(null)
  const micStreamRef = useRef<MediaStream | null>(null)
  const soundContextRef = useRef<AudioContext | null>(null)
  const cakeKnifeOrigin = useRef<number | null>(null)
  const objectUrlsRef = useRef(new Set<string>())
  const typeTimer = useRef<number | undefined>(undefined)
  const [knifeOffset, setKnifeOffset] = useState(0)

  const birthdayNow = new Date()
  const birthdayLabel = `${String(config.birthday.day).padStart(2, '0')} ${monthNames[config.birthday.month]}`
  const upcoming = new Date(birthdayNow.getFullYear(), config.birthday.month, config.birthday.day)
  if (upcoming < new Date(birthdayNow.getFullYear(), birthdayNow.getMonth(), birthdayNow.getDate())) upcoming.setFullYear(upcoming.getFullYear() + 1)
  const birthdayIsToday = birthdayNow.getMonth() === config.birthday.month && birthdayNow.getDate() === config.birthday.day
  const daysUntil = Math.ceil((upcoming.getTime() - new Date(birthdayNow.getFullYear(), birthdayNow.getMonth(), birthdayNow.getDate()).getTime()) / 86400000)

  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(max > 0 ? (window.scrollY / max) * 100 : 0)
      const sections = navLinks.map(([, id]) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
      const current = sections.find((section) => section.getBoundingClientRect().top <= 160 && section.getBoundingClientRect().bottom > 160)
      if (current) setActiveSection(current.id)
    }
    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useEffect(() => () => {
    window.clearInterval(typeTimer.current)
    micStreamRef.current?.getTracks().forEach((track) => track.stop())
    if (soundContextRef.current) void soundContextRef.current.close()
    objectUrlsRef.current.forEach((source) => URL.revokeObjectURL(source))
    objectUrlsRef.current.clear()
  }, [])

  useEffect(() => {
    if (!intro || introDone) return
    const timer = window.setTimeout(() => setIntroDone(true), 5000)
    return () => window.clearTimeout(timer)
  }, [intro, introDone])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.volume = muted ? 0 : volume
  }, [volume, muted])

  function choosePortrait(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (file) {
      const source = URL.createObjectURL(file)
      objectUrlsRef.current.add(source)
      setPortrait(source)
    }
  }

  function choosePhotos(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []).filter((file) => file.type.startsWith('image/'))
    setPhotos((previous) => [...previous, ...files.map((file) => {
      const source = URL.createObjectURL(file)
      objectUrlsRef.current.add(source)
      return { src: source, caption: '', id: `${file.name}-${file.lastModified}-${Math.random()}` }
    })])
    event.target.value = ''
  }

  function handleAudio(event: ChangeEvent<HTMLInputElement>, type: 'music' | 'voice') {
    const file = event.target.files?.[0]
    if (!file) return
    const source = URL.createObjectURL(file)
    objectUrlsRef.current.add(source)
    if (type === 'music') {
      if (musicSource) {
        URL.revokeObjectURL(musicSource)
        objectUrlsRef.current.delete(musicSource)
      }
      setMusicSource(source)
      setPlaying(false)
    } else {
      if (voiceSource) {
        URL.revokeObjectURL(voiceSource)
        objectUrlsRef.current.delete(voiceSource)
      }
      setVoiceSource(source)
    }
    event.target.value = ''
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  function playEffect(kind: 'gift' | 'bottle' | 'letter' | 'candle' | 'blow' | 'cut' | 'celebrate') {
    if (!soundEffects) return
    const frequencies: Record<typeof kind, number[]> = {
      gift: [740, 988], bottle: [587, 784], letter: [523, 659], candle: [784],
      blow: [392, 330], cut: [659, 784], celebrate: [523, 659, 784, 1047],
    }
    const context = soundContextRef.current ?? new AudioContext()
    soundContextRef.current = context
    void context.resume()
    const now = context.currentTime
    frequencies[kind].forEach((frequency, index) => {
      const start = now + index * 0.09
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(frequency, start)
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.035, start + 0.018)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(start)
      oscillator.stop(start + 0.23)
    })
  }

  function cutRibbon(index: number) {
    if (!openedGifts.includes(index)) {
      playEffect('gift')
      setOpenedGifts((current) => [...current, index])
    }
  }

  function onScissorsDown(event: PointerEvent<HTMLButtonElement>, index: number) {
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragOrigin({ index, x: event.clientX })
  }

  function onScissorsUp(event: PointerEvent<HTMLButtonElement>, index: number) {
    if (dragOrigin?.index === index && Math.abs(event.clientX - dragOrigin.x) > 24) cutRibbon(index)
    setDragOrigin(null)
  }

  function toggleCandle(index: number) {
    if (candlesBlown) return
    if (!litCandles.includes(index)) playEffect('candle')
    setLitCandles((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index])
  }

  function blowCandles() {
    if (!wishMade || litCandles.length < 5) return
    playEffect('blow')
    setCandlesBlown(true)
    setMicStatus('')
  }

  async function listenForBlow() {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMicStatus('Microphone is unavailable here. You can use the button instead.')
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      micStreamRef.current = stream
      setMicStatus('Listening... blow gently near your microphone.')
      const context = new AudioContext()
      const analyser = context.createAnalyser()
      analyser.fftSize = 256
      context.createMediaStreamSource(stream).connect(analyser)
      const samples = new Uint8Array(analyser.frequencyBinCount)
      const started = Date.now()
      const listen = () => {
        analyser.getByteTimeDomainData(samples)
        const loudness = samples.reduce((sum, value) => sum + Math.abs(value - 128), 0) / samples.length
        if (loudness > 10) {
          stream.getTracks().forEach((track) => track.stop())
          micStreamRef.current = null
          void context.close()
          blowCandles()
        } else if (Date.now() - started < 8000) {
          window.setTimeout(listen, 120)
        } else {
          stream.getTracks().forEach((track) => track.stop())
          micStreamRef.current = null
          void context.close()
          setMicStatus('We didn’t hear a blow. Try again or use the button.')
        }
      }
      listen()
    } catch {
      setMicStatus('Microphone permission was not available. You can use the button instead.')
    }
  }

  function replayBottle() {
    setBottleOpen(false)
    setBottleLetter(false)
    window.setTimeout(() => setBottleOpen(true), 200)
    window.setTimeout(() => setBottleLetter(true), 1100)
  }

  function toggleMusic() {
    const audio = audioRef.current
    if (!audio || !musicSource) {
      setShowMusic(true)
      return
    }
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      void audio.play().then(() => setPlaying(true)).catch(() => setShowMusic(true))
    }
  }

  function showNextPhoto(delta: number) {
    if (lightbox === null || photos.length === 0) return
    setLightbox((lightbox + delta + photos.length) % photos.length)
  }

  function startKnifeDrag(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.setPointerCapture(event.pointerId)
    cakeKnifeOrigin.current = event.clientX
  }

  function moveKnife(event: PointerEvent<HTMLButtonElement>) {
    if (cakeKnifeOrigin.current !== null) setKnifeOffset(Math.max(0, Math.min(115, event.clientX - cakeKnifeOrigin.current)))
  }

  function finishKnifeDrag(event: PointerEvent<HTMLButtonElement>) {
    if (cakeKnifeOrigin.current !== null && Math.abs(event.clientX - cakeKnifeOrigin.current) > 24) {
      playEffect('cut')
      setCakeCut(true)
    }
    cakeKnifeOrigin.current = null
    setKnifeOffset(0)
  }

  const allGiftsOpen = openedGifts.length === gifts.length
  const candlesReady = litCandles.length === 5

  return <>
    <AnimatePresence>{intro && <motion.div className="intro-screen" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} aria-label="Welcome to your birthday surprise">
      <div className="intro-orb"><Heart size={40} fill="currentColor" /></div>
      <div className="intro-petals" aria-hidden="true">{hearts.map((heart, i) => <span key={i} style={{ '--i': i } as React.CSSProperties}>{heart}</span>)}</div>
      <div className="intro-copy">
        <p className="intro-line line-one">Hey {config.nickname}... <span>♥</span></p>
        <p className="intro-line line-two">Do you know how special you are?</p>
        <p className="intro-line line-three">Someone made a little world just for you...</p>
        <p className="intro-line line-four tamil">உனக்காகவே உருவாக்கப்பட்ட ஒரு சின்ன அழகான உலகம்...</p>
      </div>
      <button className="button button-primary intro-open" onClick={() => { setIntro(false); setIntroDone(true) }}>Open Your Surprise <Heart size={16} fill="currentColor" /></button>
      <button className="skip-intro" onClick={() => { setIntro(false); setIntroDone(true) }}>Skip intro <ArrowRight size={14} /></button>
    </motion.div>}</AnimatePresence>

    <div className={`site-shell ${introDone ? 'is-revealed' : ''}`}>
      <div className="reading-progress" style={{ width: `${scrolled}%` }} />
      <header className="site-header">
        <button className="wordmark" onClick={() => scrollTo('home')} aria-label="Back to home"><span className="wordmark-heart">♡</span> for {config.nickname}</button>
        <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {navLinks.map(([label, id]) => <button key={id} className={activeSection === id ? 'nav-link active' : 'nav-link'} onClick={() => scrollTo(id)}>{label}</button>)}
        </nav>
        <button className="music-toggle" aria-label="Open music player" onClick={() => setShowMusic((show) => !show)}><Music2 size={16} /></button>
      </header>

      <main>
        <section id="home" className="hero section-anchor">
          <div className="hero-grain" />
          <div className="hero-copy">
            <span className="eyebrow"><span className="tiny-heart">♡</span> A little world made with love</span>
            <h1>Happy Birthday,<br /><em>my beautiful {config.nickname}.</em></h1>
            <p className="hero-date">{birthdayLabel.split(' ')[0]} <span>·</span> {monthNames[config.birthday.month].toUpperCase()} <span>·</span> {birthdayNow.getFullYear()}</p>
            <p className="hero-description">Today is all about celebrating the beautiful person you are.</p>
            <p className="tamil hero-tamil">இனிய பிறந்தநாள் வாழ்த்துக்கள், என் அழகான மிக்கு! ❤️<br />உன் வாழ்க்கை முழுவதும் மகிழ்ச்சியும் அன்பும் நிறைந்திருக்கட்டும்.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('about')}>Explore your little world <ArrowDown size={16} /></button>
              <span className="birthday-count">{birthdayIsToday ? 'Today is your special day ♡' : `${daysUntil} days until ${birthdayLabel}`}</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="portrait-frame">
              {portrait ? <img src={portrait} alt={`${config.name}, lovingly called ${config.nickname}`} /> : <div className="portrait-placeholder"><div className="placeholder-flower">✿</div><ImagePlus size={27} /><span>Your photo goes here</span><small>Only your original photo, just as it is</small><label className="upload-link">Add a photograph<input ref={fileInput} type="file" accept="image/*" onChange={choosePortrait} /></label></div>}
              <span className="frame-sparkle sparkle-a">✧</span><span className="frame-sparkle sparkle-b">✦</span>
            </div>
            <span className="floating-heart heart-a">♡</span><span className="floating-heart heart-b">✧</span><span className="floating-heart heart-c">♡</span>
            <div className="hero-caption">my favourite person <span>♡</span></div>
          </div>
          <button className="scroll-cue" onClick={() => scrollTo('about')} aria-label="Scroll to About Mii"><span>scroll to explore</span><ArrowDown size={15} /></button>
          <span className="hero-side-note">A LITTLE BIRTHDAY MAGIC · MADE JUST FOR YOU</span>
        </section>

        <section id="about" className="about section-pad section-anchor">
          <SectionHeading eyebrow="THE LITTLE THINGS I ADORE" title={`A Little About My Beautiful ${config.nickname}`} tamil={`என் ${config.tamilNickname}யைப் பற்றி சில அழகான விஷயங்கள்...`} />
          <div className="quality-grid">{qualities.map(([title, text, icon], index) => <motion.article key={title} className={`quality-card quality-${index + 1}`} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: index * 0.07 }}>
            <span className="quality-icon">{icon}</span><span className="card-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p>
          </motion.article>)}</div>
          <p className="about-footnote">There are a hundred more things I could say. For now, here are six little reminders. <Heart size={13} /></p>
        </section>

        <section id="gifts" className="gifts-section section-pad section-anchor">
          <SectionHeading eyebrow="A LITTLE SOMETHING FOR YOU" title={`Three Little Surprises for You, ${config.nickname}`} />
          <p className="section-intro">Each box carries a little piece of my heart. <span>♡</span></p>
          <div className="gift-grid">{gifts.map((gift, index) => {
            const opened = openedGifts.includes(index)
            return <motion.article key={gift.title} className={`gift-card ${gift.color} ${opened ? 'gift-open' : ''}`} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.1 }}>
              <span className="gift-number">SURPRISE 0{index + 1}</span>
              <div className="gift-stage">
                <div className={`gift-illustration ${opened ? 'box-open' : ''}`}>
                  <div className="gift-glow" />
                  <div className="gift-lid"><span /></div>
                  <div className="gift-box"><span className="gift-band" /><span className="gift-band vertical" /><span className="gift-bow">♡</span>
                    <span className={`ribbon-piece ribbon-left ${opened ? 'cut' : ''}`} /><span className={`ribbon-piece ribbon-right ${opened ? 'cut' : ''}`} />
                  </div>
                  {opened && <div className="gift-sparkles">✦　♡　✧</div>}
                </div>
              </div>
              <h3>{opened ? gift.title : 'A sealed little surprise'}</h3>
              {!opened ? <div className="cut-controls">
                <p>Drag the scissors across the ribbon, or tap to cut.</p>
                <button className="scissors-control" aria-label={`Drag scissors to cut gift ${index + 1} ribbon, or tap to cut`} onPointerDown={(event) => onScissorsDown(event, index)} onPointerUp={(event) => onScissorsUp(event, index)} onPointerCancel={() => setDragOrigin(null)} onClick={() => cutRibbon(index)}><Scissors size={17} /> Drag or tap to cut</button>
                <button className="text-button cut-tap" onClick={() => cutRibbon(index)}>Tap to cut ribbon <ArrowRight size={14} /></button>
              </div> : <motion.p className="gift-message" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>{gift.message}</motion.p>}
              {opened && <span className="gift-opened-mark"><Check size={14} /> Opened with love</span>}
            </motion.article>
          })}</div>
          <AnimatePresence>{allGiftsOpen && <motion.div className="all-gifts-message" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}><Heart size={18} fill="currentColor" /><p>{config.nickname}, all three surprises are yours!<br /><em>But you will always be my favourite gift.</em></p><span className="tamil">இந்த மூன்று பரிசுகளும் உனக்காக, {config.tamilNickname}! ஆனால் என் வாழ்க்கையில் கிடைத்த மிக அழகான பரிசு நீதான். ❤️</span></motion.div>}</AnimatePresence>
        </section>

        <section id="bottle" className="bottle-section section-pad section-anchor">
          <SectionHeading eyebrow="A NOTE THAT FOUND ITS WAY TO YOU" title={`A Little Message Just for You, ${config.nickname}...`} tamil="உனக்காக ஒரு சின்ன அன்புச் செய்தி..." />
          <div className="bottle-scene">
            <span className="bottle-star star-one">✦</span><span className="bottle-star star-two">✧</span><span className="bottle-star star-three">♡</span>
            <button className={`bottle-button ${bottleOpen ? 'bottle-is-open' : ''}`} onClick={() => { if (!bottleOpen) { playEffect('bottle'); setBottleOpen(true); window.setTimeout(() => setBottleLetter(true), 1000) } }} aria-label={bottleOpen ? 'Bottle opened' : 'Open the message bottle'}>
              <span className="bottle-cork" /><span className="bottle-neck" /><span className="bottle-glass"><span className="bottle-letter-roll">♡</span><span className="bottle-glint" /></span>
            </button>
            <p className="bottle-hint">{bottleOpen ? 'A little note, carried just for you' : 'Tap the bottle to find your little message'}</p>
          </div>
          <AnimatePresence>{bottleLetter && <motion.article className="bottle-letter" initial={{ opacity: 0, y: 28, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: 14 }}>
            <span className="letter-stamp">♡</span><TypewriterText className="bottle-copy" text={`My Dear ${config.nickname},\n\nIf this little bottle could carry all my feelings, it would never be big enough.\n\nI just want you to know that your happiness, your beautiful heart, and your lovely smile mean so much to me.\n\nNo matter how ordinary a day feels, having you in my life makes it a little more beautiful.\n\nAlways keep smiling, ${config.nickname}. ❤️`} />
            <TypewriterText className="tamil" text={'என் அன்பான மிக்கு,\n\nஇந்தச் சின்ன பாட்டிலுக்குள் என் அன்பு முழுவதையும் வைக்க முடிந்தால், அது நிச்சயம் போதாது.\n\nஉன் மகிழ்ச்சியும், அழகான மனமும், சிரிப்பும் எனக்கு மிகவும் முக்கியம்.\n\nஎப்போதும் இப்படியே அழகாகச் சிரித்துக்கொண்டே இரு, மி!!!. ❤️'} />
            <button className="text-button replay-button" onClick={replayBottle}><Sparkles size={14} /> Let me read it again</button>
          </motion.article>}</AnimatePresence>
        </section>

        <section id="cake" className="cake-section section-pad section-anchor">
          <SectionHeading eyebrow="MAKE A WISH, MY LOVE" title="A Cake Made Just for You" />
          <p className="section-intro">A little sweetness, just like you. <span>♡</span></p>
          <div className="cake-scene">
            <div className={`birthday-cake ${candlesBlown ? 'cake-dark' : ''} ${cakeCut ? 'cake-sliced' : ''}`}>
              <div className="cake-top"><span className="top-rose">✿</span><span className="top-pearls">· · · · ·</span></div>
              <div className="cake-tier tier-top"><span className="icing-drip" /></div>
              <div className="cake-tier tier-middle"><span className="rose-decoration">✿</span><span className="rose-decoration">❀</span><span className="pearls">• • • • •</span></div>
              <div className="cake-tier tier-bottom"><span className="cake-ribbon" /></div>
              <div className="cake-topper">MII</div>
              <div className="candles">{[0, 1, 2, 3, 4].map((candle) => <button className={`candle ${litCandles.includes(candle) && !candlesBlown ? 'is-lit' : ''}`} key={candle} onClick={() => toggleCandle(candle)} aria-label={`${litCandles.includes(candle) ? 'Extinguish' : 'Light'} candle ${candle + 1}`}><span className="flame" /><span className="candle-wick" /></button>)}</div>
              <div className="cake-plate" />
              {cakeCut && <motion.div className="cake-slice" initial={{ x: 0, y: 0 }} animate={{ x: 92, y: -12, rotate: 7 }}><span /></motion.div>}
              {candlesBlown && !cakeCut && <button className="cake-knife" style={{ left: `calc(61% + ${knifeOffset}px)` }} onPointerDown={startKnifeDrag} onPointerMove={moveKnife} onPointerUp={finishKnifeDrag} onPointerCancel={() => { cakeKnifeOrigin.current = null; setKnifeOffset(0) }} aria-label="Drag the cake knife across the cake to cut it"><span /><i /></button>}
            </div>
            <div className="cake-instruction"><span className="eyebrow">YOUR LITTLE BIRTHDAY RITUAL</span>
              {!candlesReady && !candlesBlown && <><h3>01 · Light the candles</h3><p>Tap each candle to light it one by one. Make all five glow!</p><div className="step-count">Candles lit <b>{litCandles.length} / 5</b></div></>}
              {candlesReady && !wishMade && !candlesBlown && <><h3>02 · Make a wish</h3><p>Close your eyes, {config.nickname}, and make your sweetest wish. ❤️</p><button className="button button-primary" onClick={() => setWishMade(true)}>I Made My Wish <Heart size={15} /></button></>}
              {wishMade && !candlesBlown && <><h3>03 · Blow the candles</h3><p className="dua-blessing">May Allah grant you everything that is good for you. Ameen.</p><div className="cake-action-row"><button className="button button-primary" onClick={blowCandles}>Blow the Candles <Sparkles size={15} /></button><button className="button button-outline" onClick={() => void listenForBlow()}><Mic size={15} /> Try microphone</button></div><small className="mic-note">Microphone is optional and only used if you choose it.</small>{micStatus && <p role="status" className="mic-status">{micStatus}</p>}</>}
              {candlesBlown && !cakeCut && <><h3>04 · Cut a little slice</h3><p>Drag the little knife across the cake, or use the button below.</p><button className="button button-primary" onClick={() => { playEffect('cut'); setCakeCut(true) }}>Cut the Cake <Scissors size={15} /></button><button className="text-button knife-fallback" onClick={() => { playEffect('cut'); setCakeCut(true) }}>Tap to cut the cake <ArrowRight size={14} /></button></>}
              {cakeCut && !celebrate && <><h3>05 · Your special day</h3><p>The sweetest slice for the sweetest person.</p><button className="button button-primary" onClick={() => { playEffect('celebrate'); setCelebrate(true) }}>Celebrate, {config.nickname}! <Heart size={15} /></button></>}
            </div>
          </div>
          <AnimatePresence>{celebrate && <motion.div className="celebration-card" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="celebration-stars">✦　✧　♡　✦</div><div className="confetti-burst" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ '--i': i } as React.CSSProperties} />)}</div>{portrait && <img src={portrait} alt={`${config.nickname}, the birthday girl`} />}
            <h3>Happy Birthday, My {config.nickname}! <span>♥</span></h3><p className="tamil">இனிய பிறந்தநாள் வாழ்த்துக்கள், என் அவளுக்கு! ❤️</p>
            <span className="celebration-confetti">✦　✧　❀　♡　✦　✧</span>
          </motion.div>}</AnimatePresence>
        </section>

        <section id="reasons" className="reasons-section section-pad section-anchor">
          <SectionHeading eyebrow="IN CASE YOU EVER FORGET" title="A Few Reasons Why You're So Special to Me" />
          <p className="section-intro">A few little truths, tucked away just for you. <span>♡</span></p>
          <div className="reasons-grid">{reasons.map((reason, index) => <button className="reason-card" key={reason}><span className="reason-front"><span className="reason-number">0{index + 1}</span><Heart size={18} /><span>Tap to unfold</span></span><span className="reason-back"><span>Because...</span><b>{reason}</b><Heart size={15} fill="currentColor" /></span></button>)}</div>
        </section>

        <section className="letters-section section-pad">
          <SectionHeading eyebrow="FOR WHATEVER THE DAY BRINGS" title="Open When You Need a Little Love" />
          <div className="envelope-grid">{letters.map((letter, index) => <button className="envelope-card" key={letter.title} onClick={() => { playEffect('letter'); setSelectedLetter(index) }}><span className="envelope-icon"><Mail size={27} /><span>♡</span></span><span className="envelope-title">{letter.title}</span><span className="envelope-action">Open your letter <ArrowRight size={13} /></span></button>)}</div>
          <AnimatePresence>{selectedLetter !== null && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedLetter(null)}><motion.article className="letter-modal" initial={{ y: 25, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, scale: .97 }} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedLetter(null)} aria-label="Close letter"><X /></button><span className="letter-seal">♡</span><span className="eyebrow">A LITTLE NOTE FOR YOU</span><h3>{letters[selectedLetter].title}</h3><p>{letters[selectedLetter].message}</p><p className="script letter-sign">Always in your corner, {config.nickname} <Heart size={14} /></p><button className="button button-outline" onClick={() => setSelectedLetter(null)}>Tuck it away <Heart size={14} /></button></motion.article></motion.div>}</AnimatePresence>
        </section>

        <section className="universe-section">
          <span className="universe-nebula nebula-one" /><span className="universe-nebula nebula-two" />
          <span className="night-star nstar-one">✦</span><span className="night-star nstar-two">✧</span><span className="night-star nstar-three">·</span><span className="night-star nstar-four">✧</span><span className="night-star nstar-five">·</span>
          <div className="crescent">☾</div><div className="universe-content"><span className="eyebrow">SOMEWHERE IN ALL THIS STARDUST</span><h2>Our Little Universe</h2><p className="universe-main">Two Different Hearts,<br />One Beautiful Journey.</p><p className="tamil">இரண்டு இதயங்கள், ஒரு அழகான பயணம்.</p><div className="star-connection"><span className="person-star">✦</span><i /><span className="person-star">✦</span></div><p className="universe-caption">Of all the stars, I’m glad our paths found each other.</p></div>
        </section>

        <section id="memories" className="memories-section section-pad section-anchor">
          <SectionHeading eyebrow="ONLY THE MOMENTS YOU CHOOSE" title="Our Little Collection of Memories" />
          <p className="section-intro">Add the photographs that mean something to you. No memories are made up here. <span>♡</span></p>
          <label className="button button-outline upload-photos"><ImagePlus size={16} /> Add photographs<input type="file" accept="image/*" multiple onChange={choosePhotos} /></label>
          {photos.length === 0 ? <div className="empty-gallery"><div className="empty-camera"><ImagePlus size={27} /></div><h3>Your little scrapbook starts here</h3><p>Add your favourite photos of her, you, or the two of you together.<br />You can add a caption to every picture, too.</p><button className="text-button" onClick={() => document.getElementById('photo-upload')?.click()}>Choose photos <ArrowRight size={14} /></button><input id="photo-upload" className="visually-hidden" type="file" accept="image/*" multiple onChange={choosePhotos} /></div>
            : <div className="photo-grid">{photos.map((photo, index) => <article className={`polaroid polaroid-${index % 4}`} key={photo.id}><button className="photo-open" onClick={() => setLightbox(index)} aria-label={`Open photo ${index + 1}`}><img src={photo.src} alt={`Personal memory ${index + 1}`} loading="lazy" /></button><input aria-label={`Caption for photo ${index + 1}`} placeholder="Write a little caption..." value={photo.caption} onChange={(event) => setPhotos((current) => current.map((item) => item.id === photo.id ? { ...item, caption: event.target.value } : item))} /></article>)}</div>}
          <AnimatePresence>{lightbox !== null && photos[lightbox] && <motion.div className="modal-backdrop photo-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)}><button className="modal-close photo-close" onClick={() => setLightbox(null)} aria-label="Close photo"><X /></button><button className="photo-nav prev-photo" onClick={(event) => { event.stopPropagation(); showNextPhoto(-1) }} aria-label="Previous photo"><ArrowLeft /></button><motion.div className="lightbox-photo" onClick={(event) => event.stopPropagation()}><img src={photos[lightbox].src} alt={photos[lightbox].caption || `Personal memory ${lightbox + 1}`} /><p>{photos[lightbox].caption || 'A little moment to keep ♡'}</p></motion.div><button className="photo-nav next-photo" onClick={(event) => { event.stopPropagation(); showNextPhoto(1) }} aria-label="Next photo"><ArrowRight /></button></motion.div>}</AnimatePresence>
        </section>

        <section className="timeline-section section-pad">
          <SectionHeading eyebrow="A STORY ONLY YOU CAN TELL" title="A Journey of Little Moments" tamil="சின்னச் சின்ன தருணங்களின் அழகான பயணம்..." />
          <p className="section-intro">Add the moments and milestones you want to remember. <span>♡</span></p>
          {timeline.length > 0 ? <div className="timeline-list">{timeline.map((item, index) => <article className="timeline-entry" key={`${item.title}-${index}`}><span className="timeline-dot">♡</span><time>{item.date || 'A little moment'}</time><h3>{item.title}</h3><p>{item.note}</p></article>)}</div> : <div className="timeline-empty"><span>♡</span><p>Your story is yours to tell. Add your first little moment when you're ready.</p></div>}
          <form className="timeline-form" onSubmit={(event) => { event.preventDefault(); if (!timelineDraft.title.trim()) return; setTimeline((current) => [...current, timelineDraft]); setTimelineDraft({ date: '', title: '', note: '' }) }}>
            <span className="eyebrow">ADD A MOMENT TO YOUR TIMELINE</span>
            <div className="timeline-fields"><input aria-label="Moment date or label" placeholder="Date or a little label" value={timelineDraft.date} onChange={(event) => setTimelineDraft({ ...timelineDraft, date: event.target.value })} /><input aria-label="Moment title" placeholder="A moment to remember" value={timelineDraft.title} onChange={(event) => setTimelineDraft({ ...timelineDraft, title: event.target.value })} /><input aria-label="Moment note" placeholder="A few words about it (optional)" value={timelineDraft.note} onChange={(event) => setTimelineDraft({ ...timelineDraft, note: event.target.value })} /><button className="button button-primary" type="submit">Add moment <Heart size={14} /></button></div>
          </form>
        </section>

        <section id="letter" className="love-letter-section section-pad section-anchor">
          <SectionHeading eyebrow="A FEW WORDS FROM MY HEART" title="A Letter From My Heart to You..." />
          <button className={`big-envelope ${letterOpen ? 'envelope-open' : ''}`} onClick={() => { if (!letterOpen) playEffect('letter'); setLetterOpen((open) => !open) }} aria-expanded={letterOpen}><span className="big-envelope-back" /><span className="big-envelope-paper"><BookHeart size={26} /><span>A letter for my {config.nickname}</span><span className="script">with all my love</span></span><span className="big-envelope-flap" /><span className="wax-seal">{letterOpen ? '♡' : 'M'}</span><span className="envelope-hint">{letterOpen ? 'The seal is open. Your letter is below.' : 'Tap the wax seal to open your letter'}</span></button>
          <AnimatePresence>{letterOpen && <motion.article className="heart-letter" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}><div className="paper-corners">✿ <span>✿</span></div>          <TypewriterText className="letter-body" text={loveLetter} /><hr /><TypewriterText className="tamil tamil-letter" text={tamilLetter} /><p className="script letter-sign">With all my love, always <Heart size={15} /></p></motion.article>}</AnimatePresence>
        </section>

        <section id="dua" className="dua-section section-pad section-anchor">
          <span className="dua-pattern" aria-hidden="true" />
          <SectionHeading eyebrow="A PRAYER FOR YOUR BEAUTIFUL LIFE" title={`A Special Dua for My ${config.nickname}`} />
          <div className="dua-card"><span className="dua-crescent">☾</span><span className="dua-stars">✦　✧　✦</span>
            <p>May Allah bless you with good health, happiness, peace, and success.<br /><br />May He strengthen your Imaan, guide you towards what is good, protect you from every harm, and fill your life with endless Barakah.<br /><br />May Allah grant you the best in this Dunya and the Akhirah.<br /><br />Ameen. 🤍</p>
            <p className="tamil dua-tamil">அல்லாஹ் உனக்கு நல்ல ஆரோக்கியத்தையும், மகிழ்ச்சியையும், மன அமைதியையும், வெற்றியையும் வழங்குவானாக.<br /><br />உன் ஈமானை வலுப்படுத்தி, நல்ல வழியில் நடத்தி, அனைத்து தீமைகளிலிருந்தும் பாதுகாத்து, உன் வாழ்க்கையில் பரக்கத்தை நிறைத்தருவானாக.<br /><br />இம்மையிலும் மறுமையிலும் உனக்கு சிறந்ததை அல்லாஹ் வழங்குவானாக.<br /><br />ஆமீன். 🤍</p>
            <button className={`dua-ameen ${dua ? 'dua-amen-active' : ''}`} onClick={() => setDua((value) => !value)}>{dua ? 'آمين · Ameen 🤍' : 'آمين'}<span>{dua ? '♡' : 'Tap to say Ameen'}</span></button>
          </div>
        </section>

        <section id="final" className="final-surprise section-pad section-anchor">
          <div className="final-orb final-orb-one" /><div className="final-orb final-orb-two" />
          <SectionHeading eyebrow="THE LAST PAGE ISN'T THE END" title={`${config.nickname}, You've Reached the Last Page...`} />
          <button className="final-reveal-button" onClick={() => setFinalRevealed((value) => !value)}><span>One More Surprise...</span><Heart size={17} fill="currentColor" /><span className="final-reveal-hint">{finalRevealed ? 'Your birthday letter is open' : 'Tap to see what’s waiting'}</span></button>
          <AnimatePresence>{finalRevealed && <motion.div className="final-letter" initial={{ opacity: 0, y: 28, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15 }}>
            <span className="final-heart">♡</span>
            {portrait ? <img src={portrait} alt={`A portrait of ${config.name}, my ${config.nickname}`} /> : <div className="final-photo-empty"><ImagePlus size={23} /><span>Your photo can go here</span><button onClick={() => scrollTo('home')}>Add a photo above</button></div>}
            <div className="final-message"><p className="script">My Beautiful {config.nickname},</p><p>If I could give you one thing for your birthday, it would be the ability to see yourself through my eyes.</p><p>You would understand how special, beautiful, and precious you are.</p><p>I hope your life is always filled with happiness, peace, love, and countless blessings.</p><p>Happy Birthday once again, my {config.nickname}. You deserve all the beautiful things life has to offer.</p><p className="script">I love you. <span>♥</span></p>
              <p className="tamil">என் அழகான ஹிஜாபி,<br /><br />இந்தப் பிறந்தநாளுக்கு என்னால் உனக்கு ஒரு விஷயம் பரிசாகக் கொடுக்க முடிந்தால், என் பார்வையில் நீ எப்படி இருக்கிறாய் என்பதை உனக்குக் காட்டுவேன்.<br /><br />அப்போதுதான் நீ எவ்வளவு அழகானவள், சிறப்பானவள், மதிப்புமிக்கவள் என்பதை உணர்வாய்.<br /><br />உன் வாழ்க்கை எப்போதும் மகிழ்ச்சி, அமைதி, அன்பு மற்றும் எண்ணற்ற நன்மைகளால் நிறைந்திருக்கட்டும்.<br /><br />மீண்டும் ஒருமுறை இனிய பிறந்தநாள் வாழ்த்துக்கள், என் அவளுக்கு.<br /><br />உனக்குத் தகுதியான எல்லா அழகான விஷயங்களும் உன் வாழ்க்கையில் கிடைக்கட்டும்.<br /><br />I love you. ❤️</p></div>
          </motion.div>}</AnimatePresence>
          {finalRevealed && <button className="button button-light" onClick={() => scrollTo('signature')}>Turn the last page <ArrowDown size={15} /></button>}
        </section>

        <section id="signature" className="signature-section section-anchor">
          <div className="signature-flowers" aria-hidden="true"><span>❀</span><span>✿</span><span>❁</span><span>✿</span><span>❀</span></div>
          <div className="signature-butterfly butterfly-left">୨୧</div><div className="signature-butterfly butterfly-right">୨୧</div>
          <svg className="drawn-heart" viewBox="0 0 100 90" aria-label="A heart, drawn with love"><path d="M50 79 C38 66 8 47 8 28 C8 7 34 3 50 24 C66 3 92 7 92 28 C92 47 62 66 50 79 Z" /></svg>
          <p className="signature-script">Made with Love,<br />Just for {config.nickname} <span>♥</span></p>
          <p className="tamil">உனக்காக, அன்புடன் உருவாக்கப்பட்டது ❤️</p>
          <div className="signature-rule"><span />✦<span /></div>
          <p className="signature-tagline">Forever a Special Part of My Story</p>
          <p className="signature-date">{birthdayLabel} <span>·</span> {config.name}'s Birthday</p>
          <p className="signature-ending">With love, always <span>♡</span></p>
        </section>
      </main>

      <div className="floating-controls"><button className="music-fab" onClick={toggleMusic} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={17} /> : <Music2 size={17} />}</button><button className="to-top" onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowUp size={17} /></button></div>

      {showMusic && <div className="music-panel"><button className="modal-close" onClick={() => setShowMusic(false)} aria-label="Close music player"><X size={17} /></button><span className="eyebrow">A LITTLE SOUNDTRACK</span><h3><AudioLines size={17} /> Music for your little world</h3>
        <div className="music-controls"><button className="button button-primary" onClick={toggleMusic} disabled={!musicSource}>{playing ? <Pause size={15} /> : <Play size={15} />}{playing ? 'Pause' : 'Play'}</button><button className="volume-button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute music' : 'Mute music'}>{muted ? <VolumeX size={17} /> : <Volume2 size={17} />}</button><input aria-label="Music volume" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></div>
        <input aria-label="Music progress" className="music-progress" type="range" min="0" max="100" step="0.1" value={musicProgress} onChange={(event) => { setMusicProgress(Number(event.target.value)); if (audioRef.current?.duration) audioRef.current.currentTime = (Number(event.target.value) / 100) * audioRef.current.duration }} />
        <button className="sound-effects-toggle" aria-pressed={soundEffects} onClick={() => setSoundEffects((enabled) => !enabled)}><AudioLines size={14} /> {soundEffects ? 'Soft sound effects are on' : 'Enable soft sound effects'} <span>{soundEffects ? 'On' : 'Off'}</span></button>
        <label className="audio-upload">Upload background music<input type="file" accept="audio/*" onChange={(event) => handleAudio(event, 'music')} /></label>
        <label className="audio-upload">Add a personal voice recording<input type="file" accept="audio/*" onChange={(event) => handleAudio(event, 'voice')} /></label>
        {voiceSource && <button className="text-button voice-play" onClick={() => { if (voiceRef.current?.paused) void voiceRef.current.play(); else voiceRef.current?.pause() }}><Mic size={14} /> Play your voice note</button>}
        {!musicSource && <p className="audio-note">Audio stays quiet until you choose to play it.</p>}
        <audio ref={audioRef} src={musicSource || undefined} onTimeUpdate={() => { if (audioRef.current?.duration) setMusicProgress((audioRef.current.currentTime / audioRef.current.duration) * 100) }} onEnded={() => setPlaying(false)} />
        <audio ref={voiceRef} src={voiceSource || undefined} />
      </div>}
    </div>
  </>
}

export default App
