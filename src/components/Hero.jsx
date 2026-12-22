import { useEffect, useRef, useState } from 'react'
import './Hero.css'
import { products, formatPrice } from '../data/products'
import { useShop } from '../shop/context'

/*
  Page-load sequence (same timing as the reference):
  0.4s  card fades in (one peach card)
  0.8s  white sticker silhouette + model rise from the bottom
  1.2s  sticker fades, logo appears
  1.3s  light left panel grows up from the bottom
  1.5s  heading (pale to dark) -> text
  2.3s  product pills one by one: grey pill -> photo -> label
  3.1s  button
*/

const lipProducts = [products.lipGloss, products.lipShine, products.lipTint]

const minis = [
  { p: products.lipGloss, tag: '(12) Lip gloss', label: 'Hydrating' },
  { p: products.lipTint, tag: '(8) Lip tint', label: 'Juicy' },
  { p: products.lipShine, tag: '(6) Lip shine', label: 'Shining' },
]

// desktop plays the recorded MP4; phones (and the recorder, ?record) use the CSS sequence
function wantsVideo() {
  if (typeof window === 'undefined') return false
  if (new URLSearchParams(window.location.search).has('record')) return false
  return window.matchMedia('(min-width: 901px)').matches
}

export default function Hero() {
  const { openProduct } = useShop()
  const videoRef = useRef(null)
  const fillRef = useRef(null)
  // 'video' = looping MP4 with player controls; 'anim' = CSS sequence (phones)
  const [mode, setMode] = useState(() => (wantsVideo() ? 'video' : 'anim'))
  const [playing, setPlaying] = useState(true)

  // pink progress line follows the video smoothly
  useEffect(() => {
    if (mode !== 'video') return
    let raf
    const tick = () => {
      const v = videoRef.current
      if (v && v.duration && fillRef.current) {
        fillRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [mode])

  const togglePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }

  const seek = (e) => {
    const v = videoRef.current
    if (!v || !v.duration) return
    const r = e.currentTarget.getBoundingClientRect()
    v.currentTime = ((e.clientX - r.left) / r.width) * v.duration
  }

  return (
    <header className="hero" id="top">
      <div className={`hero__card ${mode === 'anim' ? '' : 'hero__card--static'}`}>
        {mode === 'video' && (
          <>
            <video
              ref={videoRef}
              className="hero__video"
              src="/images/hero-video.mp4?v=2"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setMode('anim')}
              aria-hidden="true"
            />
            <div className="hero__player">
              <button
                className="hero__play"
                onClick={togglePlay}
                aria-label={playing ? 'Pause video' : 'Play video'}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>
                )}
              </button>
              <div className="hero__track" onClick={seek} role="presentation">
                <span ref={fillRef} className="hero__fill" />
              </div>
            </div>
          </>
        )}
        {/* right: model rises in front of a white sticker silhouette */}
        <div className="hero__right">
          <div className="hero__stage">
            <img className="hero__sil" src="/images/hero-model.webp" alt="" aria-hidden="true" />
            <img className="hero__model" src="/images/hero-model.webp" alt="Model holding Luméa lip gloss" />
            <span className="hero__sparkle" aria-hidden="true" />
          </div>

          <div className="hero__minis">
            {minis.map((m, i) => (
              <button key={m.label} className="mini clickable" style={{ '--i': i }} onClick={() => openProduct(m.p)}>
                <small>{m.tag}</small>
                <div className="mini__row">
                  <span className="mini__thumb">
                    <img src={m.p.img} alt="" />
                  </span>
                  <span className="mini__label">{m.label}</span>
                  <svg className="mini__line" viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 40 C 40 44, 100 46, 112 30 S 110 6, 104 4" />
                    <circle cx="2" cy="40" r="2.2" />
                    <circle cx="104" cy="4" r="2.2" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* left: light panel grows up, then content appears step by step */}
        <div className="hero__left">

          <h1 className="hero__title display">
            Bare
            <br />
            Glow
          </h1>
          <p className="hero__text">
            Discover soft lip colour made with caring ingredients<br />to bring out your natural glow.
          </p>

          <div className="hero__products">
            {lipProducts.map((p, i) => (
              <article key={p.id} className="lip-card clickable" style={{ '--i': i }} onClick={() => openProduct(p)}>
                <div className="lip-card__pill">
                  <img src={p.img} alt={p.name} />
                </div>
                <div className="lip-card__info">
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  <span>{formatPrice(p.price)}</span>
                </div>
              </article>
            ))}
          </div>

          <a href="#blush" className="btn hero__btn">
            Shop Now
            <span className="btn__icon" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  )
}
