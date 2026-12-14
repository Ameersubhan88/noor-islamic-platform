'use client';

import { useState } from 'react';
import { BookOpen, CalendarDays, ChevronDown, Compass, Menu, MoonStar, Search, X } from 'lucide-react';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Learn Islam', href: '#learn' },
  { label: 'Umrah & Hajj', href: '#journeys' },
  { label: 'Ramadan', href: '#ramadan' },
  { label: 'Islamic Calendar', href: '#calendar' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState('EN');

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Noor home">
        <span className="brand-mark"><MoonStar size={21} strokeWidth={1.6} /></span>
        <span className="brand-copy"><strong>NOOR</strong><small>ISLAMIC KNOWLEDGE & GUIDANCE</small></span>
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button search-button" aria-label="Search"><Search size={18} /></button>
        <label className="language-select" aria-label="Choose language">
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="EN">EN</option><option value="UR">اردو</option><option value="AR">العربية</option>
          </select>
          <ChevronDown size={13} />
        </label>
        <a className="header-cta" href="#explore">Explore <span>↗</span></a>
        <button className="icon-button mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">{links.map((link) => <a key={link.label} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}<a href="#daily">Daily worship</a><a href="#footer">About Noor</a></nav>}
    </header>
  );
}
