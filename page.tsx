import { ArrowDown, ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, ChevronRight, Compass, Heart, Landmark, MoonStar, Play, Sparkles, Sunrise, Video } from 'lucide-react';
import { SiteHeader } from '@/components/SiteHeader';
import { SectionHeading } from '@/components/SectionHeading';

const learning = [
  { icon: BookOpen, title: 'Quran & Tafsir', text: 'Explore the Quran with translations, explanations, and thoughtful study resources.', tag: 'Knowledge' },
  { icon: Heart, title: 'Daily Worship', text: 'Build a meaningful routine with Salah, duas, adhkar, and practical guidance.', tag: 'Practice' },
  { icon: Landmark, title: 'Islamic History', text: 'Discover the Seerah, stories of the Prophets, and the lives of the Sahaba.', tag: 'Discover' },
];
const journeys = [
  { number: '01', title: 'Umrah Guide', text: 'Prepare for your journey with clear, step-by-step guidance from Ihram to completion.', className: 'journey-umrah', icon: '☾' },
  { number: '02', title: 'Hajj Guide', text: 'Understand the rites, key days, preparation, and practical steps of Hajj.', className: 'journey-hajj', icon: '✧' },
];
const months = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul Qadah', 'Dhul Hijjah'];

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <section className="hero" id="home">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-stars" aria-hidden="true">✦　·　　 ✧　　　 ·　✦　　 ·　　 ✧</div>
        <div className="hero-content">
          <div className="hero-kicker"><span /> A PLACE TO LEARN, REFLECT & GROW</div>
          <h1>Find clarity.<br /><em>Strengthen</em> your<br />connection.</h1>
          <p className="hero-description">A thoughtful space for Islamic knowledge, everyday worship, and guidance for life’s most meaningful journeys.</p>
          <div className="hero-actions"><a className="button button-gold" href="#explore">Explore Noor <ArrowUpRight size={17} /></a><a className="text-link light-link" href="#journeys"><span className="play-outline"><Play size={12} fill="currentColor" /></span> Discover our guides</a></div>
          <div className="hero-note"><span className="note-line" /> Rooted in authentic sources. Designed for everyday life.</div>
        </div>
        <div className="hero-art" aria-label="Illustration of an illuminated mosque beneath a crescent moon">
          <div className="moon-glow"><div className="crescent">☾</div></div>
          <div className="hero-cloud cloud-a" /><div className="hero-cloud cloud-b" />
          <div className="mosque-back"><i /><i /><i /></div>
          <div className="mosque-main"><div className="main-dome" /><div className="main-roof" /><div className="main-building"><span /><span /><span /><span /><span /></div><div className="main-minaret minaret-left"><b /></div><div className="main-minaret minaret-right"><b /></div></div>
          <div className="hero-reflection" />
          <div className="art-caption"><span>01 / 04</span><span>THE JOURNEY OF KNOWLEDGE</span></div>
        </div>
        <a className="scroll-cue" href="#explore"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        <div className="hero-side-label">NOOR · KNOWLEDGE FOR THE JOURNEY</div>
      </section>

      <section className="intro-section section-pad" id="explore">
        <div className="intro-mark"><MoonStar size={26} /></div>
        <div className="intro-copy"><span className="eyebrow">WELCOME TO NOOR</span><h2>Faith is a journey.<br /><em>Let’s walk it with purpose.</em></h2></div>
        <p className="intro-text">From the foundations of faith to the details of daily practice, Noor brings trusted learning and practical guidance together in one welcoming place.</p>
      </section>

      <section className="learning-section section-pad" id="learn">
        <SectionHeading eyebrow="EXPLORE & UNDERSTAND" title="Knowledge for every part of life" description="Explore the foundations, deepen your understanding, and find guidance you can return to every day." />
        <div className="learning-grid">{learning.map((item) => { const Icon = item.icon; return <article className="learning-card" key={item.title}><div className="card-icon"><Icon size={22} strokeWidth={1.5} /></div><span className="card-tag">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><a href="#daily" className="card-link">Explore topic <ArrowUpRight size={16} /></a></article>; })}</div>
      </section>

      <section className="journey-section section-pad" id="journeys">
        <div className="journey-top"><SectionHeading eyebrow="SACRED JOURNEYS" title="Prepare with knowledge." description="Practical, step-by-step guidance for the journeys of a lifetime." /><a className="text-link dark-link" href="#journeys">View all guides <ArrowUpRight size={16} /></a></div>
        <div className="journey-grid">{journeys.map((item) => <article className={`journey-card ${item.className}`} key={item.title}><div className="journey-number">{item.number} <span>GUIDE</span></div><div className="journey-symbol">{item.icon}</div><div className="journey-card-copy"><h3>{item.title}</h3><p>{item.text}</p><a href="#journeys" aria-label={`Explore ${item.title}`}><ChevronRight size={18} /></a></div></article>)}</div>
      </section>

      <section className="ramadan-section" id="ramadan">
        <div className="ramadan-visual"><div className="ramadan-moon">☾</div><div className="ramadan-lantern lantern-one">✧</div><div className="ramadan-lantern lantern-two">✧</div><div className="ramadan-arch"><div className="arch-inner"><div className="arch-star">✦</div><span>رَمَضَان</span><small>THE MONTH OF MERCY</small></div></div><div className="ramadan-ground" /></div>
        <div className="ramadan-copy"><span className="eyebrow eyebrow-gold">A MONTH OF MERCY & REFLECTION</span><h2>Experience the<br /><em>beauty of Ramadan.</em></h2><p>Explore the meaning, routines, and blessings of Ramadan through practical learning, interactive experiences, and cinematic visual storytelling.</p><div className="ramadan-features"><span><Sparkles size={15} /> Interactive 3D scenes</span><span><Video size={15} /> Cinematic video journeys</span><span><CalendarDays size={15} /> Daily worship planner</span></div><a href="#ramadan-experience" className="button button-gold">Enter Ramadan <ArrowUpRight size={17} /></a></div>
      </section>

      <section className="experience-section section-pad" id="ramadan-experience">
        <SectionHeading eyebrow="LEARN THROUGH EXPERIENCE" title="See the story. Understand the meaning." description="A new way to explore Islamic topics through carefully designed interactive environments and short-form cinematic learning." />
        <div className="experience-grid"><article className="experience-card experience-3d"><div className="experience-art"><div className="mini-moon">☾</div><div className="mini-arch"><span>رَمَضَان</span></div><span className="art-chip"><Sparkles size={13} /> INTERACTIVE 3D</span></div><div className="experience-info"><div><span className="eyebrow">EXPLORE AT YOUR PACE</span><h3>Step inside the experience</h3><p>Discover 3D environments that help explain places, rituals, and concepts.</p></div><a href="#ramadan-experience" aria-label="Explore interactive 3D"><ArrowUpRight /></a></div></article><article className="experience-card experience-video"><div className="video-art"><div className="video-play"><Play size={20} fill="currentColor" /></div><span className="art-chip"><Video size={13} /> CINEMATIC STORIES</span><div className="video-art-caption">A JOURNEY THROUGH THE BLESSED MONTH</div></div><div className="experience-info"><div><span className="eyebrow">WATCH & REFLECT</span><h3>Learn through storytelling</h3><p>Watch original visual stories with narration, subtitles, and chapter guides.</p></div><a href="#ramadan-experience" aria-label="Watch cinematic stories"><ArrowUpRight /></a></div></article></div>
      </section>

      <section className="calendar-section section-pad" id="calendar">
        <div className="calendar-copy"><span className="eyebrow">THE HIJRI YEAR</span><h2>Explore the<br /><em>Islamic months.</em></h2><p>Learn about the significance, history, and authentic guidance connected to each month of the Hijri calendar.</p><a href="#calendar" className="text-link dark-link">Explore the calendar <ArrowUpRight size={16} /></a></div>
        <div className="months-grid">{months.map((month, index) => <a href="#calendar" className={`month-item ${month === 'Ramadan' ? 'month-highlight' : ''}`} key={month}><span>{String(index + 1).padStart(2, '0')}</span><strong>{month}</strong><ChevronRight size={15} /></a>)}</div>
      </section>

      <section className="daily-section section-pad" id="daily">
        <div className="daily-icon"><Sunrise size={28} /></div><div className="daily-copy"><span className="eyebrow">A MOMENT OF REFLECTION</span><h2>Make space for what matters.</h2><p>Build a consistent relationship with learning and worship, one small step at a time.</p></div><a href="#learn" className="button button-dark">Explore daily worship <ArrowUpRight size={17} /></a>
      </section>

      <footer className="site-footer" id="footer"><div className="footer-top"><div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-mark"><MoonStar size={21} /></span><span className="brand-copy"><strong>NOOR</strong><small>ISLAMIC KNOWLEDGE & GUIDANCE</small></span></a><p>A thoughtful home for Islamic learning, worship, and guidance.</p></div><div className="footer-column"><strong>Explore</strong><a href="#learn">Learn Islam</a><a href="#journeys">Umrah & Hajj</a><a href="#ramadan">Ramadan</a><a href="#calendar">Islamic Calendar</a></div><div className="footer-column"><strong>Learn</strong><a href="#learn">Quran & Tafsir</a><a href="#learn">Hadith</a><a href="#daily">Daily Worship</a><a href="#learn">Islamic History</a></div><div className="footer-column"><strong>About</strong><a href="#footer">Our mission</a><a href="#footer">Sources & methodology</a><a href="#footer">Contact</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Noor. Built for learning and reflection.</span><span>Learn · Reflect · Practice</span></div></footer>
    </main>
  );
}
