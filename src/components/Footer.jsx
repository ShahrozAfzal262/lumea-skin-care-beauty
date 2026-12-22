import './Footer.css'

const columns = [
  { title: 'Shop', links: ['Skin care', 'Make-up', 'Gift sets'] },
  { title: 'About', links: ['Our story', 'Ingredients', 'Journal'] },
  { title: 'Follow us', links: ['Instagram', 'Facebook', 'TikTok'] },
  { title: 'Visit us', links: ['+00 000 000 000', 'Your city, Country', 'Mon–Sat, 10am – 7pm'] },
]

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__grid">
        {columns.map((col, i) => (
          <div key={col.title} data-reveal="up" style={{ '--d': `${i * 0.12}s` }}>
            <h4>{col.title}</h4>
            <ul>
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#top">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__bottom" data-reveal="up" style={{ '--d': '0.5s' }}>
        <span>© 2026 Luméa. Made with care.</span>
        <a href="#top">Privacy Policy</a>
      </div>
    </footer>
  )
}
