import {useEffect, useState} from 'react';
import {C, SKILLS, BLOGS} from './data.js';

const SITE = 'https://www.therahulpahuja.com';
const Tags = ({items}: {items: string[]}) => <div className="tags">{items.map(t => <span key={t}>{t}</span>)}</div>;
const Links = ({items}: {items: string[][]}) => <div className="links">{items.map(([l, h]) => <a key={h} href={h}>{l} →</a>)}</div>;

export const Intro = () => (
  <section className="wrap intro"><p className="tagline">{C.hero_tagline}</p><p>{C.hero_sub}</p></section>
);

export const Impact = () => (
  <section className="wrap" id="impact">
    <h2>Core impact at scale</h2>
    <div className="why four">{C.impact_stats.map((s: any) => <article key={s.d}><strong>{s.n}</strong><h4>{s.l}</h4><p>{s.d}</p></article>)}</div>
    <p className="note">{C.impact_domain}</p>
    <div className="why">{Object.entries(SKILLS as Record<string, string[]>).map(([k, v]) => <article key={k}><h4>{k}</h4><Tags items={v} /></article>)}</div>
  </section>
);

export const Spotlight = () => (
  <section className="work" id="feature">
    <div className="wrap">
      <h2>Featured enterprise spotlight</h2>
      <h3>{C.feature_title} {C.feature_aside}</h3>
      <p className="sub">{C.feature_sub}</p>
      <p className="sub">{C.feature_desc}</p>
      <Links items={[['Idira Identity: iOS App Store', 'https://apps.apple.com/in/app/idira-identity/id499910663'], ['Google Play Store', 'https://play.google.com/store/apps/details?id=com.centrify.mdm.samsung&hl=en_IN']]} />
      <p className="sub">Platform: Android. Primitives: Android Keystore, StrongBox, Biometric CryptoObject. Scope: Architecture, ADRs, Threat Modeling.</p>
      <div className="decisions">{C.feature_decisions.map((d: any) => <article key={d.h}><h4>{d.h}</h4><p>{d.b}</p></article>)}</div>
      <Tags items={['Android Keystore', 'StrongBox', 'Biometric CryptoObject', 'AES-256', 'FIPS 140-2', 'DexGuard', 'DREAD', 'C4 Modeling', 'Preferences DataStore']} />
    </div>
  </section>
);

const PROJECTS = [
  ['Commerce by Mobile1x', 'Scaled to approx. 4,000 users, averaging 1,500–2,000 daily users over 6 months, with zero-egress asset delivery. Razorpay, Cloudflare R2, carrier shipping APIs, OTP auth.', 'https://thea2zcollection.com'],
  ['Smart Form Engine', 'Schema-driven dynamic JSON form engine that generates forms from a prompt.', ''],
  ['AI Similarity', 'Maps Android and iOS APIs side by side, to translate concepts across both ecosystems.', 'https://www.aisimilarity.com'],
  ['CodeForumBlogs', 'Community platform for technical writing with real-time collaboration and code highlighting.', 'https://www.codeforumblogs.com'],
];

export const Projects = () => (
  <section className="wrap" id="projects">
    <h2>More independent projects</h2>
    <div className="why two">{PROJECTS.map(([n, d, h]) => <article key={n}><h4>{n}</h4><p>{d}</p>{h && <Links items={[['View project', h]]} />}</article>)}</div>
  </section>
);

const TRAINING = [
  ['Application Security', 'OWASP Top 10, OWASP Mobile Top 10, secure coding for Android/iOS and web APIs. Delivered a 10-day program for approx. 20 personnel at Bharat Petroleum Corporation Limited (BPCL), and OWASP Web Application Security sessions through Koenig as a freelance trainer.'],
  ['Android', 'Kotlin, Jetpack Compose, architecture (Clean Architecture, MVI/MVVM), performance and security hardening.'],
  ['iOS', 'Swift, SwiftUI, Combine, Secure Enclave and biometric authentication.'],
  ['Backend Engineering', 'Java with SQL — API design, data modelling, and production backend fundamentals.'],
  ['C#.NET', 'C# and .NET with SQL Server.'],
];

export const Teaching = () => (
  <section className="wrap" id="training">
    <h2>Training</h2>
    <p className="note">I deliver corporate training, live-online and onsite, in:</p>
    <div className="why">{TRAINING.map(([h, p]) => <article key={h}><h4>{h}</h4><p>{p}</p></article>)}</div>
    <p className="note">Freelance training delivered for Koenig, Alchemy and Bitnest.</p>
    <p className="note"><strong>Teaching proof:</strong> designed the curriculum and trained 41 engineers (Java, Kotlin) in an Android bootcamp for a Google client project with LTIMindtree. AI fundamentals cohorts with Skilldify: approx. 100+ learners so far across 5 batches. 12+ years across Idira by Palo Alto Networks (formerly CyberArk), Conviva, Bankwest (Commonwealth Bank of Australia) and Wipro; M.Tech, BITS Pilani.</p>
    <p className="note">For trainer empanelment, commercials or a sample session outline: <a href="mailto:therahulpahuja@gmail.com">therahulpahuja@gmail.com</a></p>
  </section>
);

// Posts published after the last build are read from the repo, as the old page did.
const useBlogs = () => {
  const [posts, setPosts] = useState<any[]>(BLOGS);
  useEffect(() => {
    fetch('https://api.github.com/repos/rahulpahuja/resume_ts/contents/blogs')
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then((files: any[]) => Promise.all(files.filter(f => f.name.endsWith('.md')).sort((a, b) => b.name.localeCompare(a.name)).map(async f => {
        const href = `${SITE}/blog/${f.name.slice(0, -3)}/`;
        const known = BLOGS.find((b: any) => b.href === href);
        if (known) return known;
        const t = await (await fetch(f.download_url)).text();
        const get = (k: string) => t.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1] ?? '';
        return {title: get('title') || f.name, tag: get('tag') || 'blog', desc: get('description'), href};
      })))
      .then(setPosts)
      .catch(() => {});
  }, []);
  return posts;
};

export const Blogs = () => {
  const posts = useBlogs();
  return (
  <section className="wrap" id="blogs">
    <h2>Writing</h2>
    <div className="why">{posts.map((b: any) => <article key={b.href}><span>{b.tag}</span><h4><a href={b.href}>{b.title}</a></h4><p>{b.desc}</p></article>)}</div>
    <Links items={[['All posts', SITE + '/blog/']]} />
  </section>
  );
};

export const About = () => (
  <section className="wrap" id="about">
    <h2>About</h2>
    <p className="note">{C.about_p1}</p><p className="note">{C.about_p2}</p><p className="note">{C.about_p3}</p>
    <div className="why">
      <article><span>Education</span><h4>M.Tech, Computer Science</h4><p>BITS Pilani</p></article>
      <article><span>Based in</span><h4>Indore, India</h4><p>Open to roles worldwide</p></article>
      <article><span>Currently</span><h4>Building Mobile1x</h4><p>Independent mobile security and architecture consulting</p></article>
    </div>
    <Links items={[['LinkedIn', 'https://www.linkedin.com/in/therahulpahuja/'], ['GitHub', 'https://github.com/rahulpahuja'], ['X', 'https://www.x.com/therahulpahuja'], ['Instagram', 'https://www.instagram.com/therahulpahuja'], ['YouTube', 'https://www.youtube.com/rahulpahuja1991'], ['Codementor', 'https://www.codementor.io/@rahulpahuja?refer=badge'], ['DeDup', 'https://dedup.space'], ['Mobile1x', 'https://mobile1x.com'], ['Call +91 8819091000', 'tel:+918819091000']]} />
  </section>
);

export const Personal = () => (
  <section className="wrap" id="music">
    <h2>Personal &amp; Creative Pursuits</h2>
    <p className="note">{C.music_bio}</p>
    <p className="note">Genre: House, Deep House, Techno, Ambient. Tools: Ableton Live, Native Instruments. BPM: 120–128.</p>
    <div className="why">{[['Neon Dreams', '2026'], ['Digital Horizon', '2025'], ['Midnight Frequencies', '2025']].map(([t, y]) => <article key={t}><span>♫ {y}</span><h4>{t}</h4></article>)}</div>
    <Links items={[['Open DJ Portal', SITE + '/rellow.html']]} />
  </section>
);
