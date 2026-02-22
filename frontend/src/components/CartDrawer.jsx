import { X, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react'
import { useCart } from '../CartContext'

const rp = n => 'Rp ' + n.toLocaleString('id-ID')

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { items, remove, changeQty, total, count } = useCart()

  return (
    <>
      {open && (
        <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.35)', zIndex: 400, transition: 'opacity .25s' }} />
      )}


      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 500,
        width: 380, maxWidth: '92vw',
        background: '#fff',
        boxShadow: '-8px 0 40px rgba(0,0,0,.15)',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform .3s cubic-bezier(.4,0,.2,1)',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <ShoppingCart size={20} color="var(--orange)" />
            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--dark)' }}>Keranjang</span>
            {count > 0 && (
              <span style={{ background: 'var(--orange)', color: '#fff', borderRadius: 20, padding: '2px 9px', fontSize: '.72rem', fontWeight: 700 }}>{count} item</span>
            )}
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg)', border: 'none', borderRadius: 7, padding: 7 }}>
            <X size={18} color="var(--muted)" />
          </button>
        </div>

        {items.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, color: 'var(--muted)' }}>
            <ShoppingCart size={44} strokeWidth={1.2} color="#d1d5db" />
            <p style={{ fontWeight: 600, color: 'var(--dark)' }}>Keranjang kosong</p>
            <p style={{ fontSize: '.82rem' }}>Tambahkan menu dulu yuk!</p>
            <button onClick={onClose} style={{ marginTop: 8, background: 'var(--orange)', color: '#fff', padding: '10px 22px', borderRadius: 7, fontWeight: 600, fontSize: '.85rem' }}>
              Lihat Menu
            </button>
          </div>
        ) : (
          <>

            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
              {items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <img src={item.gambar} alt={item.nama} style={{ width: 62, height: 62, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: '.88rem', color: 'var(--dark)', marginBottom: 3 }}>{item.nama}</p>
                    <p style={{ fontSize: '.8rem', color: 'var(--orange)', fontWeight: 700 }}>{rp(item.harga)}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
                      <button onClick={() => changeQty(item.id, -1)} style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--bg)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Minus size={12} />
                      </button>
                      <span style={{ fontWeight: 700, fontSize: '.9rem', minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                      <button onClick={() => changeQty(item.id, 1)} style={{ width: 26, height: 26, borderRadius: 6, background: 'var(--orange)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Plus size={12} color="#fff" />
                      </button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                    <p style={{ fontWeight: 700, fontSize: '.88rem', color: 'var(--dark)' }}>{rp(item.harga * item.qty)}</p>
                    <button onClick={() => remove(item.id)} style={{ background: 'none', color: '#ef4444', padding: 4 }}>
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ padding: '16px 20px', borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14 }}>
                <span style={{ fontWeight: 500, color: 'var(--muted)' }}>Total</span>
                <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--dark)' }}>{rp(total)}</span>
              </div>
              <button
                onClick={() => { onClose(); onCheckout(); }}
                style={{ width: '100%', background: 'var(--orange)', color: '#fff', padding: '13px', borderRadius: 8, fontWeight: 700, fontSize: '.95rem' }}
              >
                Lanjut ke Pemesanan
              </button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
