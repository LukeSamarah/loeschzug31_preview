const crestUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2023.%20Aug.%202026%2C%2020_37_07-5RLBAR7l5fzAcLZ5HLMI2AvWDGPwQy.png'
const crestUrlTransparent = '/images/wappen-transparent.png'

export default function Impressum() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <a href="/" className="brand" aria-label="Löschzug 31 Dürwiß Startseite">
          <img className="brand-mark" src={crestUrlTransparent || "/placeholder.svg"} alt="Wappen von Dürwiß" />
          <span>LÖSCHZUG 31<br /><small>DÜRWIß</small></span>
        </a>
      </header>

      <section className="section-pad" style={{ background: '#0f100f', padding: '8rem 2rem', minHeight: 'calc(100vh - 200px)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '3rem', color: '#fff' }}>Impressum</h1>
          <div style={{ fontSize: '1rem', lineHeight: 1.8, color: '#ccc' }}>
            <p style={{ marginTop: '2rem' }}>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>Angaben gemäß § 5 TMG:</strong><br />
              Hendrik Hintzen<br />
              Eschenweg 82<br />
              52249 Eschweiler
            </p>
            <p style={{ marginTop: '2rem' }}>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>Kontakt:</strong><br />
              E-Mail: hendrik@hintzen.de
            </p>
            <p style={{ marginTop: '2rem' }}>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:</strong><br />
              Hendrik Hintzen<br />
              Eschenweg 82<br />
              52249 Eschweiler
            </p>
            <p style={{ marginTop: '2rem' }}>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>Haftungsausschluss:</strong><br />
              Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links. Für den Inhalt der verlinkten Seiten sind ausschließlich deren Betreiber verantwortlich.
            </p>
            <p style={{ marginTop: '3rem' }}>
              <a href="/" style={{ color: '#c41e3a', textDecoration: 'none' }}>← Zurück zur Startseite</a>
            </p>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-brand">
          <img src={crestUrl} alt="Wappen von Dürwiß" />
          <div>
            <strong>LÖSCHZUG 31</strong>
            <span>DÜRWIß</span>
          </div>
        </div>
        <div className="footer-copy">
          <span>© 2027 Hendrik Hintzen</span>
          <span>125 Jahre Löschzug 31</span>
        </div>
        <nav className="footer-links" aria-label="Rechtliche Hinweise">
          <a href="/impressum">Impressum</a>
          <a href="/datenschutz">Datenschutz</a>
          <a href="/">Zur Startseite ↑</a>
        </nav>
      </footer>
    </main>
  )
}
