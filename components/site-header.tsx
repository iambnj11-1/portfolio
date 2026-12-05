'use client'

import { Moon, Sun } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export function SiteHeader() {
  const [light, setLight] = useState(false)
  function toggleTheme() {
    const next = !light
    setLight(next)
    document.documentElement.classList.toggle('light', next)
  }
  return <header className="site-header"><div className="header-inner"><a className="wordmark" href="#top">Brandon</a><nav aria-label="Main navigation"><a href="#what-i-do">What I Do</a><a href="#work">Selected Work</a><Link href="/projects/">Projects</Link><a href="#faq">FAQ</a></nav><div className="header-actions"><button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}>{light ? <Moon size={17} /> : <Sun size={17} />}</button><a className="header-contact" href="mailto:your-email@example.com">Email me</a></div></div></header>
}
