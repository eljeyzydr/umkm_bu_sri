
export default function Hero() {
  return (
    <section id="hero" style={{ position: 'relative', height: '88vh', minHeight: 480, display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <img
        src="/images/menu/hero.jpg"
        alt="hero"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(0,0,0,.75) 0%, rgba(0,0,0,.4) 60%, rgba(0,0,0,.1) 100%)' }} />

      <div style={{ position: 'relative', zIndex: 2, maxWidth: 1200, margin: '0 auto', padding: '0 28px', width: '100%' }}>
        <div style={{ maxWidth: 560 }}>
          <span style={{ display: 'inline-block', background: 'var(--orange)', color: '#fff', padding: '5px 14px', borderRadius: 20, fontSize: '.75rem', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', marginBottom: 20 }}>
            Buka Hari Ini · 07.00 – 17.00
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#fff', lineHeight: 1.2, marginBottom: 18, letterSpacing: '-.02em' }}>
            Masakan Rumahan,<br />Rasa Tak Terlupakan
          </h1>
          <p style={{ fontSize: '1rem', color: 'rgba(255,255,255,.72)', lineHeight: 1.7, marginBottom: 32, maxWidth: 440 }}>
            Lebih dari 25 tahun Kantin Bu Sari menyajikan masakan segar penuh cinta untuk ribuan karyawan setiap harinya.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            <a href="#menu" style={{ background: 'var(--orange)', color: '#fff', padding: '12px 26px', borderRadius: 7, fontWeight: 600, fontSize: '.9rem' }}>
              Lihat Menu
            </a>
            <a href="#order" style={{ background: 'rgba(255,255,255,.12)', backdropFilter: 'blur(6px)', border: '1.5px solid rgba(255,255,255,.3)', color: '#fff', padding: '12px 26px', borderRadius: 7, fontWeight: 600, fontSize: '.9rem' }}>
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>

    </section>
  )
}
