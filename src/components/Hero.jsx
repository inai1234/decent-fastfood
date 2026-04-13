import React from 'react'
import StatusBadge from './StatusBadge.jsx'
import './Hero.css'

export default function Hero() {
  const scrollToMenu = () => {
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="hero">
      <div className="hero-bg">
        <div className="hero-blob blob1"></div>
        <div className="hero-blob blob2"></div>
        <div className="hero-pattern"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge-wrap">
            <StatusBadge />
          </div>

          <div className="hero-tag">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" fill="#D42B2B"/>
            </svg>
            100% Pure Veg · Thakordwar Food Court · Surat
          </div>

          <h1 className="hero-title">
            <span className="hero-title-top">Taste the</span>
            <span className="hero-title-main">
              <span className="text-red">Decent</span>
            </span>
            <span className="hero-title-bottom">Difference</span>
          </h1>

          <p className="hero-desc">
            Authentic street flavours, crafted with love. From sizzling Pav Bhaji to loaded Grilled Sandwiches — every bite tells a story of quality and freshness.
          </p>

          <div className="hero-actions">
            <button className="btn-primary" onClick={scrollToMenu}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Explore Menu
            </button>
            <a
              href="https://www.swiggy.com/menu/960896?source=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Order on Swiggy
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">4.0</span>
              <span className="stat-label">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#F5C518">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                Rating
              </span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">50+</span>
              <span className="stat-label">Menu Items</span>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <span className="stat-num">100%</span>
              <span className="stat-label">Pure Veg</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-logo-wrap">
            <div className="hero-logo-ring ring1"></div>
            <div className="hero-logo-ring ring2"></div>
            <img src="/logo.jpg" alt="Decent Fast Food" className="hero-logo-img" />
          </div>

          <div className="hero-floating-chip chip1">
            <span>🌶️</span> Spicy Options
          </div>
          <div className="hero-floating-chip chip2">
            <span>🧀</span> Loaded Cheese
          </div>
          <div className="hero-floating-chip chip3">
            <span>🍞</span> Fresh Daily
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll to explore</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{animation:'scrollBounce 1.5s ease-in-out infinite'}}>
          <path d="M12 5v14M5 12l7 7 7-7" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  )
}
