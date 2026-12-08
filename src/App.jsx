import { useRef, useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring, useTransform, useVelocity, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import * as D from './data.js';

const EASE = [0.22, 1, 0.36, 1];

function Reveal({ children, className = '', delay = 0, from = 'up' }) {
  const initial = from === 'left' ? { opacity: 0, x: -60 } : { opacity: 0, y: 46 };
  return (
    <motion.div className={className} initial={initial} whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.85, delay, ease: EASE }}>
      {children}
    </motion.div>
  );
}

function Marquee({ dir = -1 }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const offset = useRef(0);
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  useAnimationFrame((_, delta) => {
    if (reduced || !ref.current) return;
    const half = ref.current.scrollWidth / 2;
    offset.current += dir * (0.8 + Math.abs(speed.get()) * 0.012) * (delta / 16.7);
    offset.current = ((offset.current % half) + half) % half;
    x.set(-offset.current);
  });
  const row = D.marquee.flatMap((t) => [t, '✳']);
  return (
    <div className="mq" aria-hidden="true">
      <motion.div ref={ref} className="tr" style={{ x }}>
        {[...row, ...row].map((t, i) => <span key={i}>{t}</span>)}
      </motion.div>
    </div>
  );
}

function Word({ progress, i, n, children }) {
  const color = useTransform(progress, [i / n, (i + 1) / n], ['#4b3d29', '#f5eedd']);
  return <motion.span style={{ color }}>{children} </motion.span>;
}

function Lead() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = D.leadText.split(' ');
  return (
    <h2 className="d" ref={ref} aria-label={D.leadText}>
      {words.map((w, i) => <Word key={i} progress={scrollYProgress} i={i} n={words.length}>{w}</Word>)}
    </h2>
  );
}

function Header() {
  return (
    <header>
      <a className="wm" href="#top" aria-label="Faye, home">FAYE<sup>®</sup></a>
      <nav aria-label="Main">{D.nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
    </header>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 190]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  return (
    <section className="hero" ref={ref} aria-label="Introduction">
      <div className="top"><span>CIVIL ENGINEER<br /><span className="m">&amp; VIRTUAL ASSISTANT</span></span><span className="av"><i />OPEN TO OPPORTUNITIES</span></div>
      <motion.div className="title d" aria-hidden="true" style={{ y: titleY, scale: titleScale }}
        initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.3, ease: EASE }}>PORTFOLIO</motion.div>
      <motion.div className="pt" style={{ y: portraitY }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3, ease: EASE }}>
        <img src="./faye.webp" alt="Faye Tondo smiling with arms crossed" width="640" height="627" />
      </motion.div>
      <motion.div className="intro" initial={{ opacity: 0, x: -35 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.4, ease: EASE }}>
        <span className="hw">Hello, I’m</span>
        <h1 className="d">FAYE<span>.</span></h1>
        <p className="role">REGISTERED CIVIL ENGINEER</p>
        <p className="ds">Organized, accurate support for your projects, inbox and calendar. Engineered with care.</p>
        <a className="btn" href="#contact">WORK WITH ME</a>
      </motion.div>
      <motion.div className="side" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.6, ease: EASE }}>
        <div className="mani"><b>✳</b><p>Every plan.<br />Done right.</p></div>
        <div className="stats">
          {D.credentials.map(([big, small]) => (
            <div key={big}><span className="d">{big}</span><p>{small.split('\n').map((l, i) => <span key={i}>{l}<br /></span>)}</p></div>
          ))}
        </div>
      </motion.div>
      <div className="bot"><a href="#what"><span><Play size={11} fill="currentColor" /></span>SEE WHAT I DO</a><span>BENGUET, PH</span></div>
    </section>
  );
}

function Skills() {
  return (
    <section id="what" className="sec">
      <Reveal className="sh"><span className="ey">01 / WHAT I DO</span><h2 className="d">TWO SKILL SETS<span className="ac">.</span> ONE ASSISTANT<span className="ac">.</span></h2></Reveal>
      <div className="what">
        {D.skills.map((s, i) => (
          <Reveal key={s.title} className="col" from={i === 0 ? 'left' : 'up'} delay={i * 0.12}>
            <h3>{s.title}</h3>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </Reveal>
        ))}
      </div>
      <Reveal className="tkit"><span className="ey">TOOLKIT</span><div className="tags">{D.toolkit.map((t) => <span key={t}>{t}</span>)}</div></Reveal>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="sec">
      <Reveal className="lead"><div><span className="ey">02 / BEHIND THE SCREENS</span><Lead /></div><p>{D.aboutText}</p></Reveal>
      <div className="studio">
        <Reveal className="pe">
          <h3 className="ph">EDUCATION</h3>
          {D.education.map((e) => (
            <div className="edr" key={e.school}><mark>{e.years}</mark><strong>{e.school}</strong><span>{e.detail}</span></div>
          ))}
        </Reveal>
        <Reveal className="qp" delay={0.1}>
          <span className="qm d">“</span>
          <blockquote>From plans<br />and budgets,<br /><em>to work that<br />runs smoothly.</em></blockquote>
          <span className="hw">Faye</span>
          <a className="qb" href="#contact">LET’S TALK <ArrowUpRight size={12} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Hi Faye, I am ${d.get('n')} (${d.get('e')}).\n\n${d.get('m')}`;
    window.location.href = `mailto:${D.EMAIL}?subject=${encodeURIComponent(d.get('s') || `Message from ${d.get('n')}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <section id="contact" className="sec contact">
      <div className="cg">
        <Reveal><span className="ey">03 / YOUR NEXT PROJECT</span><h2 className="d">LET’S BUILD<br />TOGETHER<span className="ac">.</span></h2><p className="l">Need reliable support or a careful pair of eyes? Send me a message.</p></Reveal>
        <Reveal className="cl" delay={0.1}>
          <a href={`mailto:${D.EMAIL}`}><span><small>EMAIL</small><b>{D.EMAIL}</b></span><ArrowUpRight size={16} /></a>
          <a href={`tel:${D.PHONE_LINK}`}><span><small>PHONE</small><b>{D.PHONE}</b></span><ArrowUpRight size={16} /></a>
          <div><span><small>BASED IN</small><b>{D.LOCATION}</b></span></div>
        </Reveal>
        <Reveal delay={0.2}>
          <details>
            <summary>Send me a message</summary>
            <form onSubmit={send}>
              <label>YOUR NAME<input name="n" required autoComplete="name" maxLength="100" /></label>
              <label>YOUR EMAIL<input name="e" type="email" required autoComplete="email" /></label>
              <label>SUBJECT<input name="s" maxLength="120" /></label>
              <label>MESSAGE<textarea name="m" rows="4" required maxLength="1500" /></label>
              <button className="btn" type="submit">SEND BY EMAIL <ArrowUpRight size={14} /></button>
              <p className="nt" role="status">{sent ? 'Draft ready in your email app. Press send there.' : 'This opens a draft in your email app. Press send there.'}</p>
            </form>
          </details>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 28, restDelta: 0.001 });
  return (
    <MotionConfig reducedMotion="user">
      <motion.div id="bar" style={{ scaleX: progress }} />
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <Skills />
        <About />
        <Contact />
      </main>
      <footer><a className="wm" href="#top">FAYE<sup>®</sup></a><span>© {new Date().getFullYear()} FAYE TONDO. WHERE ENGINEERING PRECISION MEETS CREATIVE EXCELLENCE.</span></footer>
    </MotionConfig>
  );
}
