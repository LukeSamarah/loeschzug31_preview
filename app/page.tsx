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
      <header className="site-header"><a href="#start" className="brand" aria-label="Löschzug 31 Dürwiß Startseite"><img className="brand-mark" src={crestUrlTransparent || "/placeholder.svg"} alt="Wappen von Dürwiß" /><span>LÖSCHZUG 31<br /><small>DÜRWIß</small></span></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Navigation öffnen">{menuOpen ? 'Schließen' : 'Menü'} <span>☰</span></button><nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Hauptnavigation"><a href="#ueber-uns" onClick={() => setMenuOpen(false)}>Über uns</a><a href="#festausschuss" onClick={() => setMenuOpen(false)}>Festausschuss</a><a href="#programm" onClick={() => setMenuOpen(false)}>Programm</a><a href="#kontakt" onClick={() => setMenuOpen(false)}>Mitmachen</a><a className="nav-cta" href="#programm" onClick={() => setMenuOpen(false)}>12. — 13.06.2027</a></nav></header>
      <TextLoop text="LÖSCHZUG 31 · 125 JAHRE · DÜRWIß" speed={32} />
      <section id="start" className="hero"><HeroVideo src="/videos/hero.mp4" startAt={0} /><div className="hero-copy"><h1>Gemeinsam.<br /><em>Seit 1902.</em></h1><p className="hero-text">Wir feiern 125 Jahre Einsatz, Gemeinschaft und Verbundenheit. Seid dabei, wenn Dürwiß vom 12. bis 13. Juni 2027 zusammenkommt.</p><a className="button button-dark" href="#programm">Zum Festprogramm <span>↗</span></a></div><div className="hero-visual"><div className="hero-crest"><div className="crest-ring"><img src={crestUrl} alt="Wappen von Dürwiß mit drei roten Blumen" /></div></div></div><div className="hero-date"><small>JUBILÄUMS-<br />WOCHENENDE</small><strong>12</strong><span>—</span><strong>13</strong><small>JUNI<br />2027</small></div></section>
      <section className="story-image"><img src="/images/feuerwehr-team.png" alt="Mannschaft des Löschzugs vor einem Feuerwehrfahrzeug" /><div><p className="eyebrow">Einer für alle</p><h2>Wir halten<br /><em>zusammen.</em></h2><p>Feuerwehr ist für uns Verantwortung, Kameradschaft und der feste Wille, füreinander da zu sein. Bei Tag und Nacht, im Einsatz und im Alltag.</p></div></section>
      <section id="ueber-uns" className="about section-pad"><div className="section-label">01 / Über uns</div><div className="about-grid"><div><MaskedHeading text="Ein Löschzug. Eine Gemeinschaft." tag="h2" mediaType="video" src="/videos/hero.mp4" grayscale brightness={0.55} align="left" reveal="rise" trigger="view" weight={800} tracking={-0.04} textScale={0.127} fillScale={1.3} parallax={30} /></div><div className="about-copy"><p className="lead">Seit 125 Jahren sind wir da, wenn Hilfe gebraucht wird. Was uns ausmacht? Menschen, die füreinander einstehen – im Einsatz und darüber hinaus.</p><p>Der Löschzug 31 Dürwiß ist mehr als Technik und Blaulicht. Wir sind Nachbarschaft, Tradition und Teamgeist. Generationen von Feuerwehrfrauen und -männern haben unsere Geschichte geprägt – und schreiben sie bis heute weiter.</p><p>Unser Jubiläum ist deshalb nicht nur ein Blick zurück. Es ist ein Dankeschön an alle, die uns begleiten, und ein Versprechen für die Zukunft: Wir bleiben bereit.</p><a className="text-link" href="#festausschuss">Das sind wir <span>→</span></a></div></div><div className="facts"><div><b><CountUp to={125} duration={2.2} /></b><span>Jahre im Einsatz</span></div><div><b><CountUp to={31} duration={2} /></b><span>Löschzug Dürwiß</span></div><div><b><CountUp to={1} duration={1.6} /></b><span>starke Gemeinschaft</span></div></div></section>
      <section className="heritage section-pad"><div><p className="section-label">Tradition trifft Zukunft</p><h2>Von Generation<br /><em>zu Generation.</em></h2></div><div className="heritage-photo"><img src="/images/feuerwehr-fahrzeug.png" alt="Historisches und modernes Feuerwehrfahrzeug nebeneinander" /><p>Ob historische Handdruckspritze oder moderne Einsatztechnik: Unser Löschzug verbindet Vergangenheit und Zukunft.</p></div></section>
      <section id="festausschuss" className="committee section-pad"><div className="section-label light-label">02 / Festausschuss</div><div className="committee-head"><h2>Hinter jedem<br /><em>Fest steckt ein Team.</em></h2><p>Mit viel Herzblut, Ideen und unzähligen Stunden bereitet unser Festausschuss das Jubiläumswochenende vor.</p></div><div className="people-grid">{committee.map((person) => <article className="person" key={person.name}><div className="initials">{person.initials}</div><h3>{person.name}</h3><p>{person.role}</p><a href="mailto:festkomitee@loeschzug31.de">Kontakt ↗</a></article>)}</div></section>
      <section id="programm" className="program section-pad"><div className="section-label">03 / Programm</div><div className="program-head"><div><h2>Zwei Tage.<br /><span>Ein großes Fest.</span></h2></div><p>Merkt euch den Termin vor. Das komplette Programm für unser Jubiläumswochenende in Dürwiß.</p></div><div className="program-list">{program.map((item, i) => <article className="program-item" key={item.title}><div className="program-number">0{i + 1}</div><div className="program-day">{item.day}</div><div className="program-time">{item.time}</div><div className="program-info"><h3>{item.title}</h3><p>{item.detail}</p></div><span className="program-arrow">↗</span></article>)}</div></section>
      <section id="kontakt" className="contact-section section-pad"><div className="section-label">04 / Mitmachen</div><div className="contact-grid"><div><h2>Werde Teil<br /><em>unseres Teams.</em></h2><p className="lead">Du möchtest dich engagieren, Gemeinschaft erleben und etwas für Dürwiß bewegen?</p><p>Ob im Einsatzdienst, bei Veranstaltungen oder in der Unterstützung im Hintergrund: Bei uns findet jede und jeder einen Platz. Hinterlasse uns deine Kontaktdaten – wir melden uns persönlich bei dir und erzählen dir gerne mehr über den Löschzug 31.</p></div><form className="member-form" onSubmit={(event) => { event.preventDefault(); alert('Vielen Dank für dein Interesse. Wir melden uns bei dir!') }}><label htmlFor="name">Name<input id="name" name="name" type="text" placeholder="Vor- und Nachname" required /></label><label htmlFor="email">E-Mail<input id="email" name="email" type="email" placeholder="name@beispiel.de" required /></label><label htmlFor="address">Adresse<input id="address" name="address" type="text" placeholder="Straße, Hausnummer, Ort" required /></label><button className="button button-dark" type="submit">Interesse senden <span>↗</span></button><small>Deine Angaben werden nur zur Kontaktaufnahme verwendet.</small></form></div></section><section className="sponsors" aria-labelledby="sponsors-title"><p className="sponsors-eyebrow" id="sponsors-title">Mit freundlicher Unterstützung</p></section><LogoLoop logos={sponsors} speed={70} logoHeight={44} gap={64} scaleOnHover fadeOut fadeOutColor="#191a19" ariaLabel="Sponsoren des Jubiläums" />
      <section className="closing"><img src={crestUrlTransparent || "/placeholder.svg"} alt="Wappen von Dürwiß" /><div><p className="eyebrow">Wir sehen uns</p><h2>125 Jahre.<br /><em>Wir feiern zusammen.</em></h2></div><a className="button button-light" href="mailto:festkomitee@loeschzug31.de">Kontakt aufnehmen <span>↗</span></a></section><footer className="site-footer"><div className="footer-brand"><img src={crestUrl} alt="Wappen von Dürwiß" /><div><strong>LÖSCHZUG 31</strong><span>DÜRWIß · SEIT 1902</span></div></div><div className="footer-copy"><span>© 2027 Löschzug 31 Dürwiß</span><span>Freiwillige Feuerwehr Eschweiler</span></div><nav className="footer-links" aria-label="Rechtliche Hinweise"><a href="#impressum">Impressum</a><a href="#datenschutz">Datenschutz</a><a href="#start">Nach oben ↑</a></nav></footer><div className="legal-notes sr-only"><section id="impressum"><strong>Impressum</strong><span>Löschzug 31 Dürwiß · Freiwillige Feuerwehr Eschweiler<br />Vertreten durch den Festausschuss · festkomitee@loeschzug31.de</span></section><section id="datenschutz"><strong>Datenschutz</strong><span>Wir verwenden deine Angaben ausschließlich zur Kontaktaufnahme rund um das Mitgliederwerben.</span></section></div>
    </main>
  )
}
