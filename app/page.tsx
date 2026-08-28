'use client'

import { useState } from 'react'
import TextLoop from '@/components/TextLoop'
import LogoLoop from '@/components/LogoLoop'
import CountUp from '@/components/CountUp'
import HeroVideo from '@/components/HeroVideo'
import MaskedHeading from '@/components/MaskedHeading'

const crestUrl = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%2023.%20Aug.%202026%2C%2020_37_07-5RLBAR7l5fzAcLZ5HLMI2AvWDGPwQy.png'
const crestUrlTransparent = '/images/wappen-transparent.png'

const program = [
  { day: 'Samstag, 12. Juni', time: '15:00 Uhr', title: 'Kirchgang', detail: 'Gemeinsamer Auftakt in der Pfarrkirche St. Bonifatius Dürwiß' },
  { day: 'Samstag, 12. Juni', time: '16:30 Uhr', title: 'Festumzug', detail: 'Durch Dürwiß – mit befreundeten Löschzügen und Vereinen' },
  { day: 'Samstag, 12. Juni', time: '19:30 Uhr', title: 'Jubiläumsabend', detail: 'Musik, Begegnung und Tanz im Festzelt' },
  { day: 'Sonntag, 13. Juni', time: '10:30 Uhr', title: 'Frühschoppen', detail: 'Geselliges Beisammensein mit Live-Musik' },
  { day: 'Sonntag, 13. Juni', time: '11:00 Uhr', title: 'Fahrzeugausstellung', detail: 'Technik zum Anfassen für Groß und Klein' },
  { day: 'Sonntag, 13. Juni', time: '14:00 Uhr', title: 'Jugendfeuerwehr-Übung', detail: 'Unsere Nachwuchskräfte zeigen ihr Können' },
]

const sponsors = [
  { node: 'STADTWERKE ESCHWEILER', title: 'Stadtwerke Eschweiler' },
  { node: 'BÄCKEREI DÜRWIß', title: 'Bäckerei Dürwiß' },
  { node: 'AUTOHAUS RHEINLAND', title: 'Autohaus Rheinland' },
  { node: 'RAIFFEISENBANK', title: 'Raiffeisenbank' },
  { node: 'GASTHOF ZUR POST', title: 'Gasthof zur Post' },
  { node: 'ELEKTRO WEBER', title: 'Elektro Weber' },
]

const committee = [
  { initials: 'MH', name: 'Michael Hansen', role: 'Vorsitz & Gesamtkoordination' },
  { initials: 'SK', name: 'Sandra Klein', role: 'Programm & Ablauf' },
  { initials: 'TW', name: 'Thomas Weber', role: 'Logistik & Technik' },
  { initials: 'JL', name: 'Julia Lenz', role: 'Presse & Kommunikation' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="site-header"><a href="#start" className="brand" aria-label="Löschzug 31 Dürwiß Startseite"><img className="brand-mark" src={crestUrlTransparent || "/placeholder.svg"} alt="Wappen von Dürwiß" /><span>LÖSCHZUG 31<br /><small>DÜRWIß</small></span></a></header>
      <TextLoop text="LÖSCHZUG 31 · 125 JAHRE · DÜRWIß" speed={32} />
      <section id="start" className="hero"><HeroVideo src="/videos/hero.mp4" startAt={0} /><div className="hero-copy"><h1>Gemeinsam.<br /><em>Seit 1902.</em></h1><p className="hero-text">Wir feiern 125 Jahre Einsatz, Gemeinschaft und Verbundenheit. Seid dabei, wenn Dürwiß vom 12. bis 13. Juni 2027 zusammenkommt.</p></div><div className="hero-visual"><div className="hero-crest"><div className="crest-ring"><img src={crestUrl} alt="Wappen von Dürwiß mit drei roten Blumen" /></div></div></div><div className="hero-date"><small>JUBILÄUMS-<br />WOCHENENDE</small><strong>12</strong><span>—</span><strong>13</strong><small>JUNI<br />2027</small></div></section>

      {/* Vorab-Version: Sektionen temporär ausgeblendet */}
      {/* <section className="story-image">...</section> */}
      {/* <section id="ueber-uns" className="about section-pad">...</section> */}
      {/* <section className="heritage section-pad">...</section> */}
      {/* <section id="festausschuss" className="committee section-pad">...</section> */}
      {/* <section id="programm" className="program section-pad">...</section> */}
      {/* <section id="kontakt" className="contact-section section-pad">...</section> */}
      {/* <section className="sponsors">...</section> */}
      {/* <LogoLoop logos={sponsors} ... /> */}
      {/* <section className="closing">...</section> */}

      <section className="coming-soon section-pad" style={{ textAlign: 'center', padding: '8rem 2rem', background: 'linear-gradient(180deg, #1a1b1a 0%, #0f100f 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <p className="eyebrow" style={{ color: '#999', marginBottom: '1.5rem' }}>In Kürze verfügbar</p>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1.5rem', lineHeight: 1.1, color: '#fff' }}>
            Weitere Informationen<br />
            <em style={{ fontStyle: 'italic', color: '#c41e3a' }}>folgen in Kürze.</em>
          </h2>
          <p style={{ fontSize: '1.125rem', lineHeight: 1.6, color: '#ccc', maxWidth: '600px', margin: '0 auto' }}>
            Wir arbeiten mit Hochdruck daran, euch alle Details zu unserem Jubiläumswochenende zu präsentieren.
            Schaut bald wieder vorbei!
          </p>
        </div>
      </section>

      <footer className="site-footer"><div className="footer-brand"><img src={crestUrl} alt="Wappen von Dürwiß" /><div><strong>LÖSCHZUG 31</strong><span>DÜRWIß</span></div></div><div className="footer-copy"><span>© 2027 Hendrik Hintzen</span><span>125 Jahre Löschzug 31</span></div><nav className="footer-links" aria-label="Rechtliche Hinweise"><a href="/impressum">Impressum</a><a href="/datenschutz">Datenschutz</a><a href="#start">Nach oben ↑</a></nav></footer>
    </main>
  )
}
