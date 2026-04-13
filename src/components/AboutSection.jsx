import React, { useRef, useEffect, useState } from 'react'
import StatusBadge from './StatusBadge.jsx'
import './AboutSection.css'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

const schedule = [
  { days: 'Monday – Friday', time: '3:00 PM – 12:30 AM', icon: '🗓️' },
  { days: 'Saturday & Sunday', time: '3:00 PM – 1:00 AM', icon: '🎉' },
]

const highlights = [
  { icon: '🌿', title: '100% Pure Veg', desc: 'Strictly vegetarian kitchen, no exceptions' },
  { icon: '🧑‍🍳', title: 'Made Fresh Daily', desc: 'All items prepared fresh every evening' },
  { icon: '⚡', title: 'Fast Service', desc: 'Quick preparation, minimal wait time' },
  { icon: '💰', title: 'Value for Money', desc: 'Quality food at pocket-friendly prices' },
]

export default function AboutSection() {
  const [headerRef, headerInView] = useInView(0.1)
  const [contentRef, contentInView] = useInView(0.1)
  const [cardsRef, cardsInView] = useInView(0.1)

  return (
    <div className="about-section">
      <div className="about-inner">
        <div ref={headerRef} className={`section-header ${headerInView ? 'visible' : ''}`}>
          <span className="section-tag">About Us</span>
          <h2 className="section-title">
            Crafted with <span className="text-red">Passion</span>
          </h2>
          <p className="section-desc">
            Your favourite spot for pure veg street food in the heart of Laskana, Surat.
          </p>
        </div>

        <div ref={contentRef} className={`about-content ${contentInView ? 'visible' : ''}`}>
          <div className="about-card main-card">
            <div className="about-logo-section">
              <img src="/logo.jpg" alt="Decent Fast Food Logo" className="about-logo" />
              <div className="about-info">
                <h3 className="about-name">Decent Fast Food</h3>
                <p className="about-address">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="var(--red)" strokeWidth="2"/>
                    <circle cx="12" cy="10" r="3" stroke="var(--red)" strokeWidth="2"/>
                  </svg>
                  Thakordwar Food Court, Laskana, Surat
                </p>
                <div className="about-status">
                  <StatusBadge />
                </div>
                <div className="about-rating">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill={i < 4 ? '#F5C518' : '#ddd'}>
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                  <span className="rating-text">4.0 (4 ratings)</span>
                </div>
              </div>
            </div>

            <p className="about-story">
              Welcome to <strong>Decent Fast Food</strong> — Surat's beloved pure vegetarian fast food destination. 
              Nestled inside the lively Thakordwar Food Court in Laskana, we serve up iconic Mumbai-style Pav Bhaji, 
              loaded grilled sandwiches, crispy French fries, flavourful pulao, and so much more. 
              Every item on our menu is crafted with care, fresh ingredients, and a whole lot of love. 
              We believe great food should be accessible to everyone — and that's exactly what we deliver, every single day.
            </p>

            <div className="about-actions">
              <a
                href="https://share.google/A3B6CLMt0anWjTXuo"
                target="_blank"
                rel="noopener noreferrer"
                className="about-btn primary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Get Directions
              </a>
              <a
                href="https://www.swiggy.com/menu/960896?source=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="about-btn secondary"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Order on Swiggy
              </a>
            </div>
          </div>

          <div className="about-side">
            {/* Timing Card */}
            <div className="timing-card">
              <div className="timing-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="var(--red)" strokeWidth="2"/>
                  <path d="M12 6v6l4 2" stroke="var(--red)" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <h4>Opening Hours</h4>
              </div>
              <div className="timing-list">
                {schedule.map((item, i) => (
                  <div key={i} className="timing-row">
                    <div className="timing-day">
                      <span className="timing-icon">{item.icon}</span>
                      {item.days}
                    </div>
                    <div className="timing-time">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Card */}
            <div className="contact-quick-card">
              <div className="timing-header">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="var(--red)" strokeWidth="2"/>
                </svg>
                <h4>Call Us</h4>
              </div>
              <div className="contact-numbers">
                <a href="tel:+919879214210" className="phone-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  +91 98792 14210
                </a>
                <a href="tel:+919913302659" className="phone-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                  +91 99133 02659
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights */}
        <div ref={cardsRef} className={`highlights-grid ${cardsInView ? 'visible' : ''}`}>
          {highlights.map((h, i) => (
            <div
              key={i}
              className="highlight-card"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="highlight-icon">{h.icon}</span>
              <h4 className="highlight-title">{h.title}</h4>
              <p className="highlight-desc">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
