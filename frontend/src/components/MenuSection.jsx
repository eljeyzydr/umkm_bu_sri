import { useState, useEffect } from 'react'
import { Star, Plus, Check, Flame } from 'lucide-react'
import { useCart } from '../CartContext'

const TABS = [
  { key: '', label: 'Semua' },
  { key: 'makanan', label: 'Makanan' },
  { key: 'minuman', label: 'Minuman' },
  { key: 'snack', label: 'Snack' },
]

const rp = n => 'Rp ' + n.toLocaleString('id-ID')

function MenuCard({ item }) {
  const { add, items } = useCart()
  const inCart = items.find(i => i.id === item.id)
  const [flash, setFlash] = useState(false)

  const handleAdd = () => {
    add(item)
    setFlash(true)
    setTimeout(() => setFlash(false), 900)
  }

  return (
    <div style={{ background: '#fff', borderRadius: 12, boxShadow: 'var(--shadow)', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'transform .2s, box-shadow .2s' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow)' }}
    >
      <div style={{ position: 'relative', height: 190, overflow: 'hidden', background: '#f3f4f6' }}>
        <img src={item.gambar} alt={item.nama} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .4s' }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(255,255,255,.95)', borderRadius: 20, padding: '4px 9px', display: 'flex', alignItems: 'center', gap: 4, boxShadow: '0 2px 6px rgba(0,0,0,.12)' }}>
          <Star size={12} fill="#f59e0b" color="#f59e0b" />
          <span style={{ fontSize: '.78rem', fontWeight: 700, color: '#111' }}>{item.rating}</span>
        </div>
        {inCart && (
          <div style={{ position: 'absolute', top: 10, left: 10, background: 'var(--green)', borderRadius: 20, padding: '3px 9px', fontSize: '.7rem', fontWeight: 700, color: '#fff' }}>
            {inCart.qty}x di keranjang
          </div>
        )}
        {item.stok <= 5 && (
          <div style={{ position: 'absolute', bottom: 8, left: 10, background: 'rgba(220,38,38,.9)', borderRadius: 20, padding: '3px 9px', fontSize: '.68rem', fontWeight: 600, color: '#fff' }}>
            Sisa {item.stok}
          </div>
        )}
      </div>

      <div style={{ padding: '14px 16px 16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <span style={{ fontSize: '.68rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--orange)', marginBottom: 5 }}>{item.kategori}</span>
        <h3 style={{ fontWeight: 700, fontSize: '.95rem', color: 'var(--dark)', marginBottom: 4, lineHeight: 1.3 }}>{item.nama}</h3>
        <p style={{ fontSize: '.75rem', color: 'var(--muted)', marginBottom: 14, flex: 1, display: 'flex', alignItems: 'center', gap: 4 }}><Flame size={12} />{item.terjual} terjual</p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--orange)' }}>{rp(item.harga)}</span>
          <button onClick={handleAdd}
            style={{ display: 'flex', alignItems: 'center', gap: 5, background: flash ? 'var(--green)' : 'var(--orange)', color: '#fff', padding: '8px 14px', borderRadius: 7, fontWeight: 600, fontSize: '.78rem', transition: 'background .2s' }}>
            {flash ? <Check size={14} /> : <Plus size={14} />}
            {flash ? 'Ditambah' : 'Tambah'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Skeleton() {
  return (
    <div style={{ background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
      <div style={{ height: 190, background: 'linear-gradient(90deg,#f0f0f0 25%,#fafafa 50%,#f0f0f0 75%)', backgroundSize: '400px 100%', animation: 'shimmer 1.3s infinite' }} />
      <div style={{ padding: 16 }}>
        {[60,80,40].map(w => <div key={w} style={{ height: 12, background: '#f0f0f0', borderRadius: 6, marginBottom: 8, width: `${w}%` }} />)}
      </div>
    </div>
  )
}

export default function MenuSection() {
  const [tab, setTab] = useState('')
  const [menus, setMenus] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    fetch(tab ? `/api/menu?kategori=${tab}` : '/api/menu')
      .then(r => r.json())
      .then(d => { setMenus(d.data || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [tab])

  return (
    <section id="menu" style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--dark)', letterSpacing: '-.02em', marginBottom: 8 }}>Menu Hari Ini</h2>
          <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Semua masakan dibuat segar setiap pagi. Tanpa pengawet.</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 32 }}>
          <div style={{ display: 'flex', background: '#e5e7eb', borderRadius: 50, padding: 3, gap: 2 }}>
            {TABS.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)}
                style={{ padding: '8px 22px', borderRadius: 50, fontWeight: 600, fontSize: '.82rem', background: tab === t.key ? '#fff' : 'transparent', color: tab === t.key ? 'var(--dark)' : 'var(--muted)', boxShadow: tab === t.key ? '0 1px 4px rgba(0,0,0,.1)' : 'none', transition: 'all .2s' }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 20 }}>
          {loading ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />) : menus.map(m => <MenuCard key={m.id} item={m} />)}
        </div>
      </div>
      <style>{`@keyframes shimmer { 0%{background-position:-400px 0} 100%{background-position:400px 0} }`}</style>
    </section>
  )
}
