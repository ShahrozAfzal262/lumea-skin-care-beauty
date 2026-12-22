import { useCallback, useEffect, useMemo, useState } from 'react'
import { ShopContext } from './context'
import { formatPrice } from '../data/products'
import './Drawer.css'
import Checkout from './Checkout'

export default function ShopProvider({ children }) {
  const [product, setProduct] = useState(null) // product shown in the panel
  const [view, setView] = useState(null) // 'product' | 'cart' | null
  const [cart, setCart] = useState([])
  const [checkout, setCheckout] = useState(false)

  const openProduct = useCallback((p) => {
    setProduct(p)
    setView('product')
  }, [])
  const openCart = useCallback(() => setView('cart'), [])
  const close = useCallback(() => setView(null), [])

  const addToCart = useCallback((p, shade, qty) => {
    setCart((items) => {
      const key = `${p.id}-${shade}`
      const found = items.find((i) => i.key === key)
      if (found) return items.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...items, { key, product: p, shade, qty }]
    })
  }, [])

  const removeFromCart = useCallback((key) => setCart((items) => items.filter((i) => i.key !== key)), [])
  const changeQty = useCallback(
    (key, d) => setCart((items) => items.map((i) => (i.key === key ? { ...i, qty: Math.max(1, i.qty + d) } : i))),
    [],
  )
  const clearCart = useCallback(() => setCart([]), [])
  const openCheckout = useCallback(() => {
    setView(null)
    setCheckout(true)
    window.scrollTo(0, 0)
  }, [])
  const closeCheckout = useCallback(() => setCheckout(false), [])

  // Esc closes the panel; lock page scroll while it is open
  useEffect(() => {
    if (!view) return
    const onKey = (e) => e.key === 'Escape' && close()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [view, close])

  const count = cart.reduce((n, i) => n + i.qty, 0)
  const value = useMemo(() => ({ openProduct, openCart, count }), [openProduct, openCart, count])

  return (
    <ShopContext.Provider value={value}>
      {children}

      <div className={`drawer ${view ? 'is-open' : ''}`} aria-hidden={!view}>
        <div className="drawer__overlay" onClick={close} />
        <aside className={`drawer__panel ${view === 'cart' ? 'drawer__panel--cart' : ''}`} role="dialog" aria-modal="true" aria-label={view === 'cart' ? 'Cart' : 'Product details'}>
          <button className="drawer__close" onClick={close} aria-label="Close">
            ×
          </button>
          {view === 'product' && product && (
            <ProductDetail key={product.id} p={product} onAdd={addToCart} onViewCart={openCart} />
          )}
          {view === 'cart' && (
            <CartView cart={cart} onRemove={removeFromCart} onQty={changeQty} onCheckout={openCheckout} />
          )}
        </aside>
      </div>

      {checkout && <Checkout cart={cart} onBack={closeCheckout} onDone={clearCart} />}
    </ShopContext.Provider>
  )
}

function ProductDetail({ p, onAdd, onViewCart }) {
  const [shade, setShade] = useState(p.shades[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const add = () => {
    onAdd(p, shade, qty)
    setAdded(true)
  }

  return (
    <div className="pd">
      <div className="pd__img">
        <img src={p.img} alt={p.name} />
      </div>
      <span className="pd__cat">{p.category}</span>
      <h2 className="pd__name">{p.name}</h2>
      <p className="pd__price">{formatPrice(p.price)}</p>
      <p className="pd__details">{p.details}</p>

      <div className="pd__row">
        <span className="pd__label">Shade</span>
        <div className="pd__shades">
          {p.shades.map((s) => (
            <button
              key={s}
              className={`pd__shade ${shade === s ? 'is-active' : ''}`}
              style={{ background: s }}
              onClick={() => setShade(s)}
              aria-label={`Shade ${s}`}
            />
          ))}
        </div>
      </div>

      <div className="pd__row">
        <span className="pd__label">Quantity</span>
        <div className="pd__qty">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Less">
            −
          </button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} aria-label="More">
            +
          </button>
        </div>
      </div>

      <button className={`pd__add ${added ? 'is-added' : ''}`} onClick={add}>
        {added ? '✓ Added to cart' : `Add to cart · ${formatPrice(p.price * qty)}`}
      </button>
      {added && (
        <button className="pd__view" onClick={onViewCart}>
          View cart →
        </button>
      )}

      <dl className="pd__info">
        {Object.entries(p.info).map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function CartView({ cart, onRemove, onQty, onCheckout }) {
  const total = cart.reduce((n, i) => n + i.qty * i.product.price, 0)
  return (
    <div className="cart">
      <h2 className="cart__title">Your bag</h2>
      {cart.length === 0 ? (
        <p className="cart__empty">Your bag is empty. Tap any product to add it.</p>
      ) : (
        <>
          <ul className="cart__list">
            {cart.map((i) => (
              <li key={i.key}>
                <img src={i.product.img} alt="" />
                <div>
                  <strong>{i.product.name}</strong>
                  <span className="cart__shade">
                    <i style={{ background: i.shade }} /> {formatPrice(i.product.price)}
                  </span>
                  <div className="cart__qty">
                    <button onClick={() => onQty(i.key, -1)} aria-label="Less">−</button>
                    <span>{i.qty}</span>
                    <button onClick={() => onQty(i.key, 1)} aria-label="More">+</button>
                  </div>
                </div>
                <button onClick={() => onRemove(i.key)} aria-label={`Remove ${i.product.name}`}>
                  ×
                </button>
              </li>
            ))}
          </ul>
          <div className="cart__total">
            <span>Subtotal</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button className="pd__add cart__go" onClick={onCheckout}>
            Checkout
          </button>
        </>
      )}
    </div>
  )
}
