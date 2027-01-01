import {Button} from '@astryxdesign/core/Button';
import './site.css';
import {Intro, Impact, Spotlight, Projects, Teaching, Blogs, About, Personal} from './More';
import {TIMELINE} from './data.js';

const METRICS = [
  ['12+', 'Years of experience', 'blue'],
  ['$240M', 'Contracts tied to the offline feature, Palo Alto Networks', 'purple'],
  ['12B+', 'Metric computations per minute, Conviva', 'teal'],
  ['5M+', 'Enterprise and banking users', 'orange'],
] as const;

const LOGOS = [
  ['Mobile1x', 'mobile1x.svg'], ['Palo Alto Networks', 'palo-alto-networks.png'], ['CyberArk', 'cyberark.svg'],
  ['Bankwest', 'bankwest.png'], ['CBA', 'cba.svg'], ['Conviva', 'conviva.png'], ['Intellicus', 'intellicus.png'],
  ['Wipro', 'wipro.png'], ['Chevron', 'chevron.png'], ['ELCITA', 'elcita.png'],
  ['Mahindra First Choice Wheels', 'mahindra-first-choice-wheels.png'], ['Shell', 'shell.png'],
  ['Coforge', 'coforge.png'], ['LTIMindtree', 'ltimindtree.png'],
  ['BPCL', 'bpcl.svg'], ['Koenig', 'koenig.png'], ['Alchemy', 'alchemy.png'],
];



const SKILLS = ['Kotlin', 'Swift', 'Jetpack Compose', 'SwiftUI', 'Android Keystore', 'Secure Enclave', 'SDK architecture', 'Clean Architecture', 'Threat modeling', 'C4 and ADRs', 'Performance profiling', 'CI/CD'];

const WHY = [
  ['Security architecture', 'Hardware-backed storage on Android Keystore, DexGuard obfuscation, threat modeling and ADRs.'],
  ['Scale and performance', '12B+ metric computations per minute at Conviva. Secured Storage for 1.5M users at Idira.'],
  ['Ships end to end', 'Own products live on Google Play and the App Store, from architecture to release.'],
];

const PRODUCTS = [
 {
  "name": "DeDup",
  "stat": "777 users across 70+ countries",
  "text": "Finds and removes duplicate media through local analysis. All scanning and duplicate detection run on-device; your files and their metadata are never uploaded.",
  "tech": "Kotlin, Jetpack Compose, On-Device ML, MediaStore, Coroutines Flow",
  "shots": [
   "/public/dedup-ss/dashboard-1.jpg",
   "/public/dedup-ss/dashboard-2.jpg",
   "/public/dedup-ss/photos.jpg",
   "/public/dedup-ss/optimize.jpg",
   "/public/dedup-ss/assistant.jpg"
  ],
  "links": [
   [
    "Google Play",
    "https://play.google.com/store/apps/details?id=com.rp.dedup"
   ],
   [
    "App Store",
    "https://apps.apple.com/us/app/dedup-ai-photo-cleaner/id6814824281"
   ],
   [
    "Website",
    "https://dedup.space"
   ]
  ]
 },
 {
  "name": "Notes: Archive & Reflect",
  "stat": "287 users on Android and iOS",
  "text": "Offline-first capture with voice memos, speech-to-text, image OCR, drawings and reminders behind a biometric vault. Notes are stored locally; cloud AI (Android) and Google Sign-In sync are opt-in.",
  "tech": "Native Swift & Kotlin, Core ML OCR, Speech-to-Text, Biometric Vault, SQLite/Room",
  "shots": [
   "/public/notes-ss/home-1.jpg",
   "/public/notes-ss/home-2.jpg",
   "/public/notes-ss/detail.jpg",
   "/public/notes-ss/search.jpg",
   "/public/notes-ss/settings.jpg"
  ],
  "links": [
   [
    "Google Play",
    "https://play.google.com/store/apps/details?id=com.rp.notes"
   ],
   [
    "App Store",
    "https://apps.apple.com/us/app/notes-archive-reflect/id6798175378"
   ],
   [
    "Website",
    "https://mobile1x.com/notes/"
   ],
   [
    "Privacy Policy",
    "https://www.therahulpahuja.com/notes-app/privacy-policy.html"
   ]
  ]
 }
];

const Actions = () => (
  <div className="actions">
    <Button label="Book a 30-min intro call" variant="primary" size="lg" href="https://calendly.com/therahulpahuja/30min" target="_blank" rel="noopener noreferrer" />
    <Button label="Download resume" variant="primary" size="lg" href="/public/rahul_pahuja_resume.pdf" />
    <Button label="Email me" variant="secondary" size="lg" href="mailto:therahulpahuja@gmail.com" />
    <Button label="LinkedIn" variant="secondary" size="lg" href="https://linkedin.com/in/therahulpahuja" />
    <Button label="GitHub" variant="secondary" size="lg" href="https://github.com/rahulpahuja" />
    <Button label="View in 3D" variant="secondary" size="lg" href="/?v=3d" />
    <Button label="App Icon Resizer" variant="secondary" size="lg" href="/app-icon-resizer/" />
    <Button label="Game" variant="secondary" size="lg" href="/game/" className="game-btn" icon={<img src="/game/icon-192.png" alt="" width={32} height={32} />} />
  </div>
);

export default function App() {
  return (
    <main>
      <nav className="nav"><div className="wrap"><b>Rahul Pahuja</b>
        <a href="/services/">Services</a><a href="#feature">Spotlight</a><a href="#lab">Products</a><a href="#ai">AI &amp; Training</a><a href="#work">Career</a><a href="#blogs">Blogs</a><a href="#about">About</a><a href="#contact">Contact</a>
        <a href="https://linkedin.com/in/therahulpahuja">LinkedIn</a><a href="https://github.com/rahulpahuja">GitHub</a>
        <a className="resume" href="/public/rahul_pahuja_resume.pdf">Resume</a></div></nav>
      <header className="hero" id="hero">
        <div className="wrap hero-grid">
          <div>
            <p className="pill"><i /> Open to Staff / Lead roles, open to relocation</p>
            <p className="now">Currently building <a href="https://mobile1x.com">Mobile1x</a></p>
            <h1>Rahul Pahuja builds mobile systems <em>enterprises trust.</em></h1>
            <p className="lead">Staff Software Engineer, Mobile Security. Android and iOS, app shielding, SDKs and scale.</p>
            <Actions />
          </div>
          <img className="photo" src="/public/profile.jpg" alt="Rahul Pahuja" />
        </div>
        <div className="wrap metrics">
          {METRICS.map(([v, l]) => <div className="metric" key={l}><strong>{v}</strong><span>{l}</span></div>)}
        </div>
      </header>

      <section className="logos" aria-label="Experience across">
        <h3>Experience across</h3>
        <div className="track">
          {[...LOGOS, ...LOGOS].map(([n, f], i) => (
            <figure key={i} aria-hidden={i >= LOGOS.length}><img src={`/3d/logos/${f}`} alt="" /><figcaption>{n}</figcaption></figure>
          ))}
        </div>
        <small>All logos and company names are trademarks of their respective owners, shown only to indicate work experience. No endorsement is implied.</small>
      </section>

      <Intro />
      <Impact />
      <Spotlight />

      <section className="wrap">
        <h2>Why hire me</h2>
        <div className="why">{WHY.map(([h, p], i) => <article key={h}><span>0{i + 1}</span><h4>{h}</h4><p>{p}</p></article>)}</div>
      </section>

      <section className="work" id="lab">
        <div className="wrap">
          <h2>Products I built</h2>
          {PRODUCTS.map(p => (
            <article className="product" key={p.name}>
              <div><b>{p.stat}</b><h3>{p.name}</h3><p>{p.text}</p><p>{p.tech}</p><div className="links">{p.links.map(([l, h]) => <a key={h} href={h}>{l} →</a>)}</div></div>
              <div className="shots">{p.shots.map((s, i) => <img key={s} src={s} alt={`${p.name} screenshot ${i + 1}`} loading="lazy" />)}</div>
            </article>
          ))}
          <p className="also">Also: <a href="https://mobile1x.com">Mobile1x</a>, and Commerce by Mobile1x scaled to approx. 4,000 users.</p>
        </div>
      </section>

      <Projects />

      <section className="wrap" id="ai">
        <h2>AI and training</h2>
        <div className="why">
          <article><span>AI agents</span><h4>Agents for app reviews</h4></article>
          <article><span>Training</span><h4>Claude Code</h4></article>
          <article><span>Training</span><h4><a href="https://skilldify.com/">Skilldify AI</a></h4><p>AI fundamentals: approx. 100+ learners so far across 5 batches.</p></article>
          <article><span>Training</span><h4>Android bootcamp, LTIMindtree</h4><p>Google client project: designed the curriculum and trained 41 engineers.</p></article>
        </div>
      </section>

      <section className="wrap" id="work">
        <h2>Career, by impact</h2>
        <ol className="timeline">
          {TIMELINE.map((r: any) => (
            <li key={r.co}><time>{r.period}</time><div className="job"><h4>{r.role}</h4><b>{r.co}</b><ul>{r.bullets.map((x: string) => <li key={x}>{x}</li>)}</ul>
              {r.links && <div className="links">{r.links.map((l: any) => <a key={l.href} href={l.href}>{l.label} →</a>)}</div>}</div></li>
          ))}
        </ol>
      </section>

      <Teaching />
      <Blogs />
      <About />
      <Personal />

      <footer className="cta" id="contact">
        <div className="wrap">
          <h2>Hiring? Let's talk.</h2>
          <div className="chips">{SKILLS.map(s => <span key={s}>{s}</span>)}</div>
          <Actions />
          <p className="legal">
            <a href="/privacy/">Privacy Policy</a> · <a href="/terms/">Terms of Use</a> · <a href="#" data-consent-settings>Cookie settings</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
