import { useEffect, useState } from 'react'
import { formatPrice } from '../data/products'
import './Checkout.css'

const DELIVERY = 250
const FREE_FROM = 5000

const empty = { name: '', email: '', phone: '', address: '', city: '', postcode: '', note: '' }

export default function Checkout({ cart, onBack, onDone }) {
  const [form, setForm] = useState(empty)
  const [pay, setPay] = useState('cod')
  const [errors, setErrors] = useState({})
  const [order, setOrder] = useState(null) // set after "Place order"

  // full page: lock the site behind it, Esc goes back
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onBack()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onBack])

  const items = order ? order.items : cart
  const subtotal = items.reduce((n, i) => n + i.qty * i.product.price, 0)
  const delivery = subtotal >= FREE_FROM || subtotal === 0 ? 0 : DELIVERY
  const total = subtotal + delivery

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (form.name.trim().length < 2) er.name = 'Please enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Please enter a valid email'
    if (form.phone.replace(/\D/g, '').length < 10) er.phone = 'Please enter a valid phone number'
    if (form.address.trim().length < 5) er.address = 'Please enter your address'
    if (form.city.trim().length < 2) er.city = 'Please enter your city'
    return er
  }

  const placeOrder = (e) => {
    e.preventDefault()
    const er = validate()
    setErrors(er)
    if (Object.keys(er).length) return
    const id = 'LM' + String(Date.now()).slice(-6)
    setOrder({ id, items: cart, name: form.name.trim().split(' ')[0] })
    onDone()
    document.querySelector('.co')?.scrollTo(0, 0)
  }

  return (
    <div className="co" role="dialog" aria-modal="true" aria-label="Checkout">
      <header className="co__top">
        <button className="co__back" onClick={onBack}>
          ← {order ? 'Back to shop' : 'Back'}
        </button>
        <span className="co__logo">LUMÉA</span>
        <span className="co__secure">🔒 Secure checkout</span>
      </header>

      {order ? (
        <div className="co__done">
          <div className="co__tick" aria-hidden="true">✓</div>
          <h1 className="co__title">Thank you, {order.name}!</h1>
          <p>Your order has been placed. We will call you to confirm it soon.</p>
          <p className="co__id">
            Order number <strong>{order.id}</strong>
          </p>
          <Summary items={order.items} subtotal={subtotal} delivery={delivery} total={total} />
          <button className="co__btn" onClick={onBack}>
            Continue shopping
          </button>
        </div>
      ) : cart.length === 0 ? (
        <div className="co__done">
          <h1 className="co__title">Your bag is empty</h1>
          <p>Add a product first, then come back to check out.</p>
          <button className="co__btn" onClick={onBack}>
            Back to shop
          </button>
        </div>
      ) : (
        <form className="co__grid" onSubmit={placeOrder} noValidate>
          <div className="co__form">
            <h1 className="co__title">Checkout</h1>

            <fieldset>
              <legend>1. Your details</legend>
              <Field label="Full name" error={errors.name}>
                <input value={form.name} onChange={set('name')} autoComplete="name" />
              </Field>
              <div className="co__two">
                <Field label="Email" error={errors.email}>
                  <input type="email" value={form.email} onChange={set('email')} autoComplete="email" />
                </Field>
                <Field label="Phone" error={errors.phone}>
                  <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="03XX XXXXXXX" />
                </Field>
              </div>
            </fieldset>

            <fieldset>
              <legend>2. Delivery address</legend>
              <Field label="Address" error={errors.address}>
                <input value={form.address} onChange={set('address')} autoComplete="street-address" placeholder="House, street, area" />
              </Field>
              <div className="co__two">
                <Field label="City" error={errors.city}>
                  <input value={form.city} onChange={set('city')} autoComplete="address-level2" />
                </Field>
                <Field label="Postal code (optional)">
                  <input value={form.postcode} onChange={set('postcode')} autoComplete="postal-code" />
                </Field>
              </div>
              <Field label="Order note (optional)">
                <textarea rows="2" value={form.note} onChange={set('note')} placeholder="Anything we should know?" />
              </Field>
            </fieldset>

            <fieldset>
              <legend>3. Payment</legend>
              <label className={`co__pay ${pay === 'cod' ? 'is-active' : ''}`}>
                <input type="radio" name="pay" checked={pay === 'cod'} onChange={() => setPay('cod')} />
                <span>
                  <strong>Cash on delivery</strong>
                  <small>Pay when your order arrives</small>
                </span>
              </label>
              <label className="co__pay is-disabled">
                <input type="radio" name="pay" disabled />
                <span>
                  <strong>Card payment</strong>
                  <small>Coming soon</small>
                </span>
              </label>
            </fieldset>
          </div>

          <aside className="co__side">
            <h2>Order summary</h2>
            <Summary items={cart} subtotal={subtotal} delivery={delivery} total={total} />
            {delivery > 0 && (
              <p className="co__hint">Add {formatPrice(FREE_FROM - subtotal)} more for free delivery.</p>
            )}
            <button type="submit" className="co__btn">
              Place order · {formatPrice(total)}
            </button>
          </aside>
        </form>
      )}
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <label className={`co__field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <em>{error}</em>}
    </label>
  )
}

function Summary({ items, subtotal, delivery, total }) {
  return (
    <div className="co__sum">
      <ul>
        {items.map((i) => (
          <li key={i.key}>
            <span className="co__thumb">
              <img src={i.product.img} alt="" />
              <b>{i.qty}</b>
            </span>
            <span className="co__iname">
              {i.product.name}
              <small>
                <i style={{ background: i.shade }} /> {i.product.category}
              </small>
            </span>
            <span>{formatPrice(i.product.price * i.qty)}</span>
          </li>
        ))}
      </ul>
      <dl>
        <div>
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{delivery ? formatPrice(delivery) : 'Free'}</dd>
        </div>
        <div className="co__total">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
    </div>
  )
}
