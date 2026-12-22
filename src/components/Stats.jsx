import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const heading = 'We help your skin feel healthy, calm and confident, with care made just for you.'

const stats = [
  { value: 12, suffix: '+', text: 'Years of caring for skin with certified dermatologists and therapists' },
  { value: 8000, suffix: '+', text: 'Happy clients who trust us with their daily glow and confidence' },
  { value: 40, suffix: '+', text: 'Clinical treatments and products made for every skin type' },
]

function CountUp({ to, suffix, delay = 0 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const el = ref.current
    let frame
    let timer
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        timer = setTimeout(() => {
          const start = performance.now()
          const duration = 2000
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1)
            setN(Math.round(to * (1 - Math.pow(1 - p, 4))))
            if (p < 1) frame = requestAnimationFrame(tick)
          }
          frame = requestAnimationFrame(tick)
        }, delay)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [to, delay])

  return (
    <span ref={ref}>
      {n.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="stats" id="about">
      <div className="stats__shape" data-reveal="shape" aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <path d="M60 40 h220 a90 90 0 0 1 0 180 h-140 a50 50 0 0 0 0 100 h220" />
        </svg>
      </div>

      <div className="stats__inner">
        <h2 className="stats__title" data-reveal="words">
          {heading.split(' ').map((word, i) => (
            <span key={i} className="word" style={{ '--i': i }}>
              {word}{' '}
            </span>
          ))}
        </h2>

        <div className="stats__copy">
          <p data-reveal="up" style={{ '--d': '0.5s' }}>
            Every visit starts with a proper skin consultation. Our experts study your skin type, lifestyle and
            goals, then build a simple routine and treatment plan that fits your life, not the other way round.
          </p>
          <p data-reveal="up" style={{ '--d': '0.65s' }}>
            From gentle facials to advanced clinical treatments, we use dermatologist-approved products with
            clean, nourishing ingredients, so you see real results without harsh side effects.
          </p>
        </div>

        <div className="stats__grid">
          {stats.map((s, i) => (
            <div key={s.text} className="stat" data-reveal="up" style={{ '--d': `${i * 0.2}s` }}>
              <strong className="stat__num">
                <CountUp to={s.value} suffix={s.suffix} delay={i * 200} />
              </strong>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
