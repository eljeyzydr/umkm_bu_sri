import { useState } from 'react'
import { CartProvider } from './CartContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import CartDrawer from './components/CartDrawer'
import OrderSection from './components/OrderSection'
import CekOrderSection from './components/CekOrderSection'
import Footer from './components/Footer'

function Inner() {
  const [cartOpen, setCartOpen] = useState(false)

  const scrollToOrder = () => {
    document.getElementById('order')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar onCartOpen={() => setCartOpen(true)} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={scrollToOrder}
      />

      <div style={{ paddingTop: 62 }}>
        <Hero />
        <MenuSection />
        <OrderSection />
        <CekOrderSection />
        <Footer />
      </div>
    </>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Inner />
    </CartProvider>
  )
}
