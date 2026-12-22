import './BlushShadow.css'
import { products, formatPrice } from '../data/products'
import { useShop } from '../shop/context'

const items = [products.blushCoral, products.blushRose, products.shadowPink, products.shadowBrown]

export default function BlushShadow() {
  const { openProduct } = useShop()

  return (
    <section className="blush" id="blush">
      <h2 className="blush__title display" data-reveal="ink" style={{ '--d': '0.1s' }}>
        Soft
        <br />Blush
      </h2>
      <p className="blush__text" data-reveal="ink" style={{ '--d': '0.5s' }}>
        Light, easy colour for your cheeks and eyes<br />that stays fresh from morning to night.
      </p>

      {/* Products appear one after another: grey circle wipes up → photo fades in → text darkens */}
      <div className="blush__grid" data-reveal="seq">
        {items.map((p, i) => (
          <article key={p.id} className="blush-item clickable" style={{ '--i': i }} onClick={() => openProduct(p)}>
            <div className="blush-item__img">
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="blush-item__info">
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <span>{formatPrice(p.price)}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
