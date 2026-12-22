import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const stats = [
  { value: 12, suffix: '+', text: 'Years of expert skin care by certified dermatologists' },
  { value: 8000, suffix: '+', text: 'Happy clients trust us for their daily glow and confidence' },
  { value: 40, suffix: '+', text: 'Treatments and products made with care for every skin type' },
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
      <div className="stats__inner">
        <div className="stats__hello">
          <h2 data-reveal="up">Let's Glow Together</h2>
          <p data-reveal="up" style={{ '--d': '0.15s' }}>
            Have a question or want a skin consultation? Send us a message.
            <br />
            We would love to help you find your perfect routine! ✨
          </p>
          <span className="stats__dash" data-reveal="up" style={{ '--d': '0.3s' }} aria-hidden="true" />
        </div>
      </div>

      {/* about block: heading on the left, numbers below, pink shape top-right */}
      <div className="stats__about">
        <div className="stats__shape" data-reveal="shape" aria-hidden="true">
          <svg viewBox="0 0 400 400">
            <path d="M60 40 h220 a90 90 0 0 1 0 180 h-140 a50 50 0 0 0 0 100 h220" />
          </svg>
        </div>

        <h2 className="stats__lead" data-reveal="up">
          We bring out your natural glow with gentle, expert care made for your skin.
        </h2>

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
