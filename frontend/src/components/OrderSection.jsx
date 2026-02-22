import { useState } from 'react'
import { ShoppingBag, CheckCircle, X, Minus, Plus } from 'lucide-react'
import { useCart } from '../CartContext'

const rp = n => 'Rp ' + n.toLocaleString('id-ID')

export default function OrderSection() {
  const { items, changeQty, remove, total, clear } = useCart()
  const [nama, setNama] = useState('')
  const [meja, setMeja] = useState('')
  const [catatan, setCatatan] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const handleOrder = async () => {
    if (!nama.trim()) return setError('Nama wajib diisi.')
    if (!meja.trim()) return setError('Nomor meja wajib diisi.')
    if (items.length === 0) return setError('Keranjang kosong.')
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama, meja, catatan,
          items: items.map(i => ({ menuId: i.id, qty: i.qty })),
        }),
      })
      const data = await res.json()
      if (data.success) {
        setResult(data.data)
        clear()
        setNama(''); setMeja(''); setCatatan('')
      } else {
        setError(data.message)
      }
    } catch {
      setError('Tidak dapat terhubung ke server.')
    } finally {
      setLoading(false)
    }
  }

  const INPUT = {
    width: '100%', padding: '11px 14px', borderRadius: 8,
    border: '1.5px solid var(--border)', fontSize: '.88rem',
    background: '#fafafa', color: 'var(--dark)', outline: 'none',
    transition: 'border-color .2s',
  }

  return (
    <section id="order" style={{ padding: '80px 24px', background: '#fff' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--dark)', letterSpacing: '-.02em', marginBottom: 8 }}>Form Pemesanan</h2>
          <p style={{ color: 'var(--muted)', fontSize: '.9rem' }}>Isi nama & nomor meja kamu, lalu konfirmasi pesanan.</p>
        </div>

        {result && (
          <div style={{ background: 'var(--green-lt)', border: '1px solid #86efac', borderRadius: 12, padding: '24px 28px', marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <CheckCircle size={22} color="var(--green)" />
              <span style={{ fontWeight: 700, fontSize: '1rem', color: '#14532d' }}>Pesanan Berhasil!</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px', marginBottom: 14 }}>
              {[
                ['Kode Pesanan', result.kode],
                ['Nama', result.nama],
                ['Meja', result.meja],
                ['Total', rp(result.total)],
              ].map(([k, v]) => (
                <div key={k}>
                  <span style={{ fontSize: '.72rem', color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.08em' }}>{k}</span>
                  <p style={{ fontWeight: 700, color: 'var(--dark)', fontSize: '.9rem' }}>{v}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: '.8rem', color: '#15803d' }}>Simpan kode pesanan kamu untuk cek status di bawah.</p>
            <button onClick={() => setResult(null)} style={{ marginTop: 14, background: 'none', color: 'var(--muted)', fontSize: '.8rem', display: 'flex', alignItems: 'center', gap: 5 }}>
              <X size={13} /> Tutup
            </button>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, alignItems: 'start' }}>
          <div>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 20, color: 'var(--dark)' }}>Detail Pemesan</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: '.82rem', fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Nama <span style={{ color: 'var(--orange)' }}>*</span></label>
                <input value={nama} onChange={e => setNama(e.target.value)} placeholder="Nama kamu" style={INPUT}
                  onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
              <div>
                <label style={{ fontSize: '.82rem', fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Nomor Meja <span style={{ color: 'var(--orange)' }}>*</span></label>
                <input value={meja} onChange={e => setMeja(e.target.value)} placeholder="Contoh: Meja 5" style={INPUT}
                  onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
              <div>
                <label style={{ fontSize: '.82rem', fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Catatan (opsional)</label>
                <textarea value={catatan} onChange={e => setCatatan(e.target.value)} placeholder="Tidak suka pedas, dll." rows={3}
                  style={{ ...INPUT, resize: 'vertical' }}
                  onFocus={e => e.target.style.borderColor = 'var(--orange)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 20, color: 'var(--dark)' }}>Ringkasan Pesanan</h3>
            {items.length === 0 ? (
              <div style={{ background: 'var(--bg)', borderRadius: 10, padding: '32px 20px', textAlign: 'center', color: 'var(--muted)' }}>
                <ShoppingBag size={32} strokeWidth={1.2} style={{ margin: '0 auto 10px' }} />
                <p style={{ fontSize: '.85rem' }}>Belum ada item. Tambahkan dari menu!</p>
                <a href="#menu" style={{ display: 'inline-block', marginTop: 12, background: 'var(--orange)', color: '#fff', padding: '9px 20px', borderRadius: 7, fontSize: '.82rem', fontWeight: 600 }}>
                  Lihat Menu
                </a>
              </div>
            ) : (
              <div style={{ background: 'var(--bg)', borderRadius: 10, padding: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
                  {items.map(item => (
                    <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={item.gambar} alt={item.nama} style={{ width: 44, height: 44, borderRadius: 7, objectFit: 'cover', flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 600, fontSize: '.82rem', color: 'var(--dark)' }}>{item.nama}</p>
                        <p style={{ fontSize: '.75rem', color: 'var(--orange)' }}>{rp(item.harga)}</p>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <button onClick={() => changeQty(item.id, -1)} style={{ width: 24, height: 24, borderRadius: 5, background: '#e5e7eb', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Minus size={11} />
                        </button>
                        <span style={{ fontWeight: 700, fontSize: '.85rem', minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
                        <button onClick={() => changeQty(item.id, 1)} style={{ width: 24, height: 24, borderRadius: 5, background: 'var(--orange)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Plus size={11} color="#fff" />
                        </button>
                        <button onClick={() => remove(item.id)} style={{ background: 'none', color: '#ef4444', paddingLeft: 4 }}>
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontWeight: 500, color: 'var(--muted)', fontSize: '.85rem' }}>Total</span>
                  <span style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--dark)' }}>{rp(total)}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div style={{ marginTop: 20, background: 'var(--red-lt)', border: '1px solid #fca5a5', borderRadius: 8, padding: '12px 16px', fontSize: '.85rem', color: 'var(--red)' }}>
            {error}
          </div>
        )}

        <button
          onClick={handleOrder}
          disabled={loading || items.length === 0}
          style={{ marginTop: 24, width: '100%', background: items.length === 0 ? '#e5e7eb' : 'var(--orange)', color: items.length === 0 ? 'var(--muted)' : '#fff', padding: '14px', borderRadius: 9, fontWeight: 700, fontSize: '1rem', cursor: items.length === 0 ? 'not-allowed' : 'pointer', transition: 'background .2s' }}
        >
          {loading ? 'Memproses...' : items.length === 0 ? 'Tambahkan Menu Terlebih Dahulu' : `Pesan Sekarang · ${rp(total)}`}
        </button>
      </div>

      <style>{`
        @media (max-width: 640px) {
          #order .order-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
