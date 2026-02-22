import { useState } from 'react'
import { Search, Package, Clock, Flame, CheckCircle, XCircle } from 'lucide-react'

const rp = n => 'Rp ' + n.toLocaleString('id-ID')

const STATUS = {
  antri:      { bg: '#fef3c7', text: '#92400e', label: 'Mengantre',  icon: Clock },
  diproses:   { bg: '#dbeafe', text: '#1e40af', label: 'Diproses',   icon: Flame },
  selesai:    { bg: '#dcfce7', text: '#14532d', label: 'Selesai',    icon: CheckCircle },
  dibatalkan: { bg: '#fee2e2', text: '#7f1d1d', label: 'Dibatalkan', icon: XCircle },
}

export default function CekOrderSection() {
  const [kode, setKode] = useState('')
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const cek = async () => {
    if (!kode.trim()) return setError('Masukkan kode pesanan.')
    setError(''); setOrder(null); setLoading(true)
    try {
      const res = await fetch(`/api/order/${kode.trim()}`)
      const data = await res.json()
      if (data.success) setOrder(data.data)
      else setError(data.message)
    } catch {
      setError('Tidak dapat terhubung ke server.')
    } finally {
      setLoading(false)
    }
  }

  const s = order ? (STATUS[order.status] || STATUS.antri) : null

  return (
    <section id="cek-order" style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 560, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--orange-lt)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
            <Package size={24} color="var(--orange)" />
          </div>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--dark)', letterSpacing: '-.02em', marginBottom: 8 }}>Cek Status Pesanan</h2>
          <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Masukkan kode pesanan yang kamu terima setelah memesan.</p>
        </div>

        <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
          <input
            value={kode}
            onChange={e => setKode(e.target.value.toUpperCase())}
            onKeyDown={e => e.key === 'Enter' && cek()}
            placeholder="Contoh: ORD-0001"
            style={{ flex: 1, padding: '12px 16px', borderRadius: 9, border: '1.5px solid var(--border)', fontSize: '.9rem', fontWeight: 600, letterSpacing: '.05em', outline: 'none', background: '#fff', textTransform: 'uppercase' }}
            onFocus={e => e.target.style.borderColor = 'var(--orange)'}
            onBlur={e => e.target.style.borderColor = 'var(--border)'}
          />
          <button onClick={cek} disabled={loading}
            style={{ background: 'var(--orange)', color: '#fff', padding: '12px 22px', borderRadius: 9, fontWeight: 700, fontSize: '.88rem', display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0, opacity: loading ? .7 : 1 }}>
            <Search size={16} />
            {loading ? 'Mencari...' : 'Cek'}
          </button>
        </div>

        {error && (
          <div style={{ background: 'var(--red-lt)', border: '1px solid #fca5a5', borderRadius: 8, padding: '11px 15px', fontSize: '.85rem', color: 'var(--red)', marginBottom: 16 }}>{error}</div>
        )}

        {order && (
          <div style={{ background: '#fff', borderRadius: 12, border: '1px solid var(--border)', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
            <div style={{ background: s.bg, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <p style={{ fontSize: '.72rem', fontWeight: 600, color: s.text, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: 2 }}>Status Pesanan</p>
                <p style={{ fontWeight: 800, fontSize: '1rem', color: s.text, display: 'flex', alignItems: 'center', gap: 6 }}><s.icon size={16} /> {s.label}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '.72rem', color: s.text, opacity: .7, marginBottom: 2 }}>Kode</p>
                <p style={{ fontWeight: 800, fontSize: '1rem', color: s.text, letterSpacing: '.06em' }}>{order.kode}</p>
              </div>
            </div>

            <div style={{ padding: '18px 20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 16px', marginBottom: 18 }}>
                {[['Nama', order.nama], ['Meja', order.meja], ['Total', rp(order.total)], ['Waktu', new Date(order.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })]].map(([k, v]) => (
                  <div key={k}>
                    <p style={{ fontSize: '.7rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 2 }}>{k}</p>
                    <p style={{ fontWeight: 700, color: 'var(--dark)', fontSize: '.9rem' }}>{v}</p>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                <p style={{ fontSize: '.75rem', fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 10 }}>Item Pesanan</p>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem', marginBottom: 7 }}>
                    <span style={{ color: 'var(--text)' }}>{item.nama} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>×{item.qty}</span></span>
                    <span style={{ fontWeight: 600 }}>{rp(item.subtotal)}</span>
                  </div>
                ))}
              </div>

              {order.catatan && (
                <div style={{ marginTop: 12, background: 'var(--bg)', borderRadius: 7, padding: '10px 12px', fontSize: '.8rem', color: 'var(--muted)' }}>
                  <span style={{ fontWeight: 600 }}>Catatan: </span>{order.catatan}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
