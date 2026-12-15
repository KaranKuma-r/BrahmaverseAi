import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/mulish/latin-400.css'
import '@fontsource/mulish/latin-500.css'
import '@fontsource/mulish/latin-600.css'
import '@fontsource/mulish/latin-700.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/league-spartan/300.css'
import '@fontsource/league-spartan/400.css'
import '@fontsource/league-spartan/500.css'
import '@fontsource/league-spartan/700.css'
import './style.css'

const portions = [
  ['Personal (4 Slides)', '$0.00'],
  ['Medium (8 Slides)', '$3.00'],
  ['Familiar (10 Slides)', '$6.00'],
  ['Jumbo (12 Slides)', '$10.00'],
]
const dishes = [
  { image: 'sushi', name: 'Sushi', price: '$103.0' },
  { image: 'salad', name: 'Salad', price: '$50.0' },
  { image: 'pasta', name: 'Pasta', price: '$12.99' },
  { image: 'dessert', name: 'Berry dessert', price: '$8.20' },
]
const initialOrders = [
  { id: 'shake-1', image: 'shake', name: 'Strawberry Shake', date: '29 Nov, 01:20 pm', count: '2 items', price: '₹20.00' },
  { id: 'burger-1', image: 'burger', name: 'Chicken Burger', date: '17 Oct, 01:20 pm', count: '1 item', price: '₹20.00' },
]
const pizza = { image: 'pizza', name: 'Lorem ipsum dolor sit amet', price: '₹14.00' }
const foodImage = name => `${import.meta.env.BASE_URL}food/${name}.webp`

function Icon({ name }) {
  return <img src={`${import.meta.env.BASE_URL}icons/${name}.svg`} alt="" />
}

function BackArrow() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 12H5M5 12L11 18M5 12L11 6" stroke="#FB7632" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <Icon name="status-time"/><Icon name="status-indicators"/>
    </div>
  )
}

function Keypad({ onKey }) {
  const letters = ['', 'ABC', 'DEF', 'GHI', 'JKL', 'MNO', 'PQRS', 'TUV', 'WXYZ']
  return (
    <div className="keypad" aria-label="Number pad">
      {letters.map((label, index) => (
        <button key={index} type="button" aria-label={String(index + 1)} onClick={() => onKey(String(index + 1))}>
          <span>{index + 1}</span>{label && <small aria-hidden="true">{label}</small>}
        </button>
      ))}
      <button className="zero" type="button" onClick={() => onKey('0')}>0</button>
      <button className="erase" type="button" aria-label="Delete digit" onClick={() => onKey('delete')}><Icon name="delete"/></button>
    </div>
  )
}

function Auth({ verify, phone, setPhone, code, setCode, go }) {
  const [seconds, setSeconds] = useState(30)
  const [error, setError] = useState('')
  const input = useRef(null)
  useEffect(() => {
    if (!verify || seconds === 0) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [verify, seconds])

  const value = verify ? code : phone
  const update = verify ? setCode : setPhone
  const limit = verify ? 6 : 10
  const change = next => {
    setError('')
    update(next.replace(/\D/g, '').slice(0, limit))
  }
  const submit = event => {
    event.preventDefault()
    if (value.length !== limit) {
      setError(verify ? 'Enter the 6-digit code.' : 'Enter a 10-digit mobile number.')
      return
    }
    go(verify ? 'home' : 'verify')
  }

  const displayPhone = phone ? `${phone.slice(0, 5)} ${phone.slice(5)}`.trim() : '12345 67890'

  return (
    <form className={verify ? 'auth verify' : 'auth'} onSubmit={submit}>
      <div className="auth-copy">
        <button className="back" type="button" aria-label="Back" onClick={() => {
          if (verify) { setCode(''); go('signup') }
          else { setPhone(''); setError('') }
        }}><BackArrow/></button>
        <div className="auth-heading">
          <h1>{verify ? '6-digit code' : 'Sign Up to Fastor'}</h1>
          {verify ? (
            <p>Please enter the code we’ve sent to<br/><strong>+91 {displayPhone}</strong></p>
          ) : (
            <p>Let us know your mobile number and we will send you an OTP for verification.</p>
          )}
        </div>
        {verify ? (
          <>
            <div className="code-field">
              <input ref={input} aria-label="6-digit verification code" autoComplete="one-time-code" inputMode="none" value={code} onChange={event => change(event.target.value)}/>
              <div className="code-boxes" aria-hidden="true">
                {Array.from({ length: 6 }, (_, index) => (
                  <React.Fragment key={index}>
                    {index === 3 && <span>-</span>}
                    <div className={index === code.length ? 'current' : ''}>{code[index]}</div>
                  </React.Fragment>
                ))}
              </div>
            </div>
            <div className="resend">I didn’t receive a code {seconds > 0
              ? <span>(00:{String(seconds).padStart(2, '0')})</span>
              : <button type="button" onClick={() => { change(''); setSeconds(30) }}>Resend code</button>}
            </div>
          </>
        ) : (
          <label className="phone-field">
            <strong>+91</strong>
            <span className="phone-divider" aria-hidden="true"/>
            <input
              aria-label="Mobile number"
              autoComplete="off"
              name="mobile_number"
              inputMode="none"
              value={phone.length > 5 ? `${phone.slice(0, 5)} - ${phone.slice(5)}` : phone}
              placeholder="00000 - 00000"
              onChange={event => change(event.target.value)}
            />
          </label>
        )}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
      <div className="auth-actions">
        <button className="primary" type="submit">{verify ? 'Continue' : 'Get OTP'}</button>
        {!verify && <p className="terms">By clicking, I accept the <strong>Terms & Conditions</strong> and <strong>Privacy Policy</strong></p>}
      </div>
      <Keypad onKey={key => change(key === 'delete' ? value.slice(0, -1) : value + key)}/>
    </form>
  )
}

function CartModal({ cart, onUpdateQty, onCheckout, onClose }) {
  return (
    <div className="cart-backdrop" role="dialog" aria-modal="true" aria-label="Your cart" onClick={event => event.target === event.currentTarget && onClose()}>
      <div className="cart-sheet">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button type="button" className="cart-close" aria-label="Close cart" onClick={onClose}>×</button>
        </div>
        <div className="cart-items">
          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <img src={foodImage(item.image)} alt="" />
              <div className="cart-item-info">
                <strong>{item.name}</strong>
                <span>{item.portion} · {item.price}</span>
              </div>
              <div className="cart-qty">
                <button type="button" aria-label={`Decrease ${item.name}`} onClick={() => onUpdateQty(item.id, -1)}>−</button>
                <span>{item.quantity}</span>
                <button type="button" aria-label={`Increase ${item.name}`} onClick={() => onUpdateQty(item.id, 1)}>+</button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="primary" onClick={onCheckout}>Place Order</button>
      </div>
    </div>
  )
}

function Home({ open, cart, orders, setOrders, showNotice, openCart }) {
  const [slide, setSlide] = useState(2)
  const offers = ['10% OFF', '20% OFF', '30% OFF', '15% OFF', '25% OFF']
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  return (
    <div className="home">
      <header className="location"><p>Current Locations</p><strong>Model Town, New Delhi</strong></header>
      <div className="greeting">
        <span>Karan</span>
        <button type="button" className="dining" aria-label="Browse food" onClick={() => document.getElementById('best').scrollIntoView({ block: 'nearest', behavior: 'smooth' })}><Icon name="dining"/></button>
        <button type="button" className="wallet" aria-label="Cart" onClick={() => cartCount ? openCart() : showNotice('Your cart is empty.')}><Icon name="wallet"/>{cartCount > 0 && <small>{cartCount}</small>}</button>
      </div>
      <div className="home-content">
        <section id="best">
          <h2>Best Seller</h2>
          <div className="bestsellers">
            {dishes.map(dish => (
              <button key={dish.image} type="button" aria-label={dish.name} onClick={() => open(dish)}>
                <img src={foodImage(dish.image)} alt=""/><span>{dish.price}</span>
              </button>
            ))}
          </div>
        </section>
        <button className="offer" type="button" onClick={() => open(pizza)}>
          <span className="offer-copy"><span>Experience our<br/> delicious new dish</span><strong>{offers[slide]}</strong></span>
          <img src={foodImage('pizza-banner')} alt="Pizza"/>
        </button>
        <div className="offer-dots" aria-label="Offers">
          {offers.map((offer, index) => <button key={offer} type="button" aria-label={offer} aria-pressed={slide === index} onClick={() => setSlide(index)}/>)}
        </div>
        <section className="popular">
          <h2>Popular Items</h2>
          {orders.map(order => (
            <article className="order" key={order.id}>
              <img src={foodImage(order.image)} alt=""/>
              <div className="order-details">
                <div><h3>{order.name}</h3><strong>{order.price}</strong></div>
                <div className="order-meta"><span>{order.date}</span><span>{order.count}</span></div>
                <div>
                  <button type="button" onClick={() => { setOrders(orders.filter(item => item.id !== order.id)); showNotice(`${order.name} order cancelled.`) }}>Cancel Order</button>
                  <button type="button" onClick={() => showNotice(`Tracking is unavailable for this demo order.`)}>Track Driver</button>
                </div>
              </div>
            </article>
          ))}
          {orders.length === 0 && <p className="empty">No active orders.</p>}
        </section>
      </div>
    </div>
  )
}

function Detail({ dish, add, goBack }) {
  const [quantity, setQuantity] = useState(3)
  const [portion, setPortion] = useState(3)
  return (
    <div className="detail">
      <button className="image-back" type="button" aria-label="Back to menu" onClick={goBack}>
        <img className="hero" src={foodImage(dish.image)} alt={dish === pizza ? 'Pizza' : dish.name}/>
      </button>
      <div className="price-row">
        <strong>{dish.price}</strong>
        <div className="quantity">
          <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity(quantity - 1)}>−</button>
          <output aria-label="Quantity">{quantity}</output>
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button>
        </div>
      </div>
      <div className="detail-copy">
        <h1>{dish.name}</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
      </div>
      <fieldset className="portions">
        <legend>Personal portion</legend>
        {portions.map(([name, price], index) => (
          <label key={name}>
            <span>{name}</span><span className="dotted"/><span>{price}</span>
            <input type="radio" name="portion" checked={portion === index} onChange={() => setPortion(index)}/>
          </label>
        ))}
      </fieldset>
      <button
        className="primary add"
        type="button"
        onClick={() => add({
          id: `${dish.image}-${portion}`,
          image: dish.image,
          name: dish === pizza ? 'Pizza' : dish.name,
          price: dish.price,
          quantity,
          portion: portions[portion][0],
        })}
      >Add to cart</button>
      <div className="home-indicator" aria-hidden="true"/>
    </div>
  )
}

function App() {
  const screens = ['signup', 'verify', 'home', 'detail']
  const getScreen = () => {
    const hash = location.hash.slice(1)
    return screens.includes(hash) ? hash : 'signup'
  }
  const [screen, setScreen] = useState(getScreen)
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [dish, setDish] = useState(pizza)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [orders, setOrders] = useState(initialOrders)
  const [notice, setNotice] = useState('')
  useEffect(() => {
    const sync = () => { setScreen(getScreen()); setNotice(''); setCartOpen(false) }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(''), 3500)
    return () => clearTimeout(timer)
  }, [notice])
  const go = next => {
    history.pushState(null, '', `#${next}`)
    setScreen(next)
    setNotice('')
    setCartOpen(false)
  }
  const addToCart = item => {
    setCart(prev => {
      const existing = prev.find(entry => entry.id === item.id)
      if (existing) {
        return prev.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity + item.quantity } : entry)
      }
      return [...prev, item]
    })
    go('home')
    setNotice(`Added ${item.quantity} × ${item.name} to cart`)
  }
  const updateCartQty = (id, delta) => {
    setCart(prev => {
      const next = prev
        .map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
      if (next.length === 0) setCartOpen(false)
      return next
    })
  }
  const placeOrder = () => {
    const newOrders = cart.map((item, idx) => ({
      id: `${item.id}-${Date.now()}-${idx}`,
      image: item.image,
      name: item.name,
      date: 'Just now',
      count: `${item.quantity} ${item.quantity === 1 ? 'item' : 'items'}`,
      price: item.price,
    }))
    setOrders(prev => [...newOrders, ...prev])
    setCart([])
    setCartOpen(false)
    setNotice('Order placed!')
  }
  return (
    <main className="phone">
      <StatusBar/>
      {(screen === 'signup' || screen === 'verify') && (
        <Auth key={screen} verify={screen === 'verify'} {...{ phone, setPhone, code, setCode, go }}/>
      )}
      {screen === 'home' && <Home open={item => { setDish(item); go('detail') }} {...{ cart, orders, setOrders }} showNotice={setNotice} openCart={() => setCartOpen(true)}/>}
      {screen === 'detail' && <Detail dish={dish} goBack={() => go('home')} add={addToCart}/>}
      {screen === 'home' && cartOpen && cart.length > 0 && (
        <CartModal cart={cart} onUpdateQty={updateCartQty} onCheckout={placeOrder} onClose={() => setCartOpen(false)}/>
      )}
      {notice && <div role="status" className="toast">{notice}</div>}
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App/>)
