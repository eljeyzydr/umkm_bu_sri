import { UtensilsCrossed, MapPin, Phone, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark)', color: 'rgba(255,255,255,.55)', padding: '52px 24px 28px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 48, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--orange)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UtensilsCrossed size={15} color="#fff" />
              </div>
              <span style={{ fontWeight: 700, color: '#fff', fontSize: '.95rem' }}>Kantin Bu Sari</span>
            </div>
            <p style={{ fontSize: '.82rem', lineHeight: 1.75 }}>Melayani dengan cinta sejak 1998. Masakan rumahan terbaik untuk hari kerjamu di Gedung Graha Sari.</p>
          </div>
          <div>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.85rem', marginBottom: 16 }}>Informasi</h4>
            {[
              [MapPin, 'Gedung Graha Sari Lt. 1, Jl. Gatot Subroto, Jakarta Selatan'],
              [Phone, '0812-3456-7890'],
              [Clock, 'Sen–Jum: 07.00–17.00'],
            ].map(([Icon, text], i) => (
              <div key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', marginBottom: 10 }}>
                <Icon size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                <span style={{ fontSize: '.8rem', lineHeight: 1.5 }}>{text}</span>
              </div>
            ))}
          </div>
          <div>
            <h4 style={{ color: '#fff', fontWeight: 600, fontSize: '.85rem', marginBottom: 16 }}>Navigasi</h4>
            {['#hero|Beranda', '#menu|Menu', '#order|Pesan', '#cek-order|Cek Order'].map(l => {
              const [href, label] = l.split('|')
              return <a key={label} href={href} style={{ display: 'block', fontSize: '.82rem', color: 'rgba(255,255,255,.55)', marginBottom: 9, transition: 'color .15s' }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.55)'}
              >{label}</a>
            })}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 20, textAlign: 'center', fontSize: '.75rem' }}>
          © {new Date().getFullYear()} Kantin Bu Sari — Hak cipta dilindungi
        </div>
      </div>
      <style>{`@media(max-width:640px){footer .footer-grid{grid-template-columns:1fr !important}}`}</style>
    </footer>
  )
}
