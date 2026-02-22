import { useState, useEffect } from 'react'
import { ChefHat, ShoppingCart } from 'lucide-react'
import { useCart } from '../CartContext'

export default function Navbar({ onCartOpen }) {
  const { count } = useCart()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const links = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Menu',    href: '#menu' },
    { label: 'Pesan',   href: '#order' },
    { label: 'Cek Order', href: '#cek-order' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 300,
      background: '#fff',
      borderBottom: '1px solid var(--border)',
      boxShadow: scrolled ? '0 2px 12px rgba(0,0,0,.07)' : 'none',
      transition: 'box-shadow .25s',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChefHat size={17} color="#fff" strokeWidth={2.2} />
          </div>
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--dark)', letterSpacing: '-.01em' }}>Kantin Bu Sari</span>
        </div>

        <div style={{ display: 'flex', gap: 32, '@media(maxWidth:768px)': { display: 'none' } }} className="nav-links">
          {links.map(l => (
            <a key={l.label} href={l.href} style={{ fontSize: '.875rem', fontWeight: 500, color: 'var(--muted)', transition: 'color .15s' }}
              onMouseEnter={e => e.target.style.color = 'var(--orange)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >{l.label}</a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            onClick={onCartOpen}
            style={{ position: 'relative', background: count > 0 ? 'var(--orange-lt)' : 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 14px', display: 'flex', alignItems: 'center', gap: 7, fontWeight: 600, fontSize: '.82rem', color: count > 0 ? 'var(--orange)' : 'var(--muted)', transition: 'all .2s' }}
          >
            <ShoppingCart size={16} />
            Keranjang
            {count > 0 && (
              <span style={{ position: 'absolute', top: -7, right: -7, background: 'var(--orange)', color: '#fff', borderRadius: '50%', width: 20, height: 20, fontSize: '.68rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {count}
              </span>
            )}
          </button>

          <a href="#order" style={{ background: 'var(--orange)', color: '#fff', padding: '9px 18px', borderRadius: 7, fontWeight: 600, fontSize: '.82rem' }}>
            Pesan Sekarang
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .nav-links { display: none !important; } }
      `}</style>
    </nav>
  )
}
