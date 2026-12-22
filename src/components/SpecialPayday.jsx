import './SpecialPayday.css'
import { products } from '../data/products'
import { useShop } from '../shop/context'

export default function SpecialPayday() {
  const { openProduct } = useShop()
  return (
    <section className="payday" id="offers">
      <div className="payday__stage">
        <span className="payday__bg" data-reveal="blur" aria-hidden="true">
          LUMÉA
        </span>

        <div className="payday__content">
          <h2 className="payday__title display" data-reveal="up" style={{ '--d': '0.3s' }}>
            Glow
            <br />
            Week
            <span className="payday__badge">Up to 30% off</span>
          </h2>

          <div
            className="payday__product clickable"
            data-reveal="drop"
            style={{ '--d': '0.6s' }}
            onClick={() => openProduct(products.blushSatin)}
          >
            <img src={products.blushSatin.img} alt={products.blushSatin.name} />
          </div>

          <p className="payday__text" data-reveal="up" style={{ '--d': '0.5s' }}>
            Save on our best-loved foundation this week only.<br />Limited stock, so grab yours before it is gone.
          </p>
        </div>
      </div>
    </section>
  )
}
