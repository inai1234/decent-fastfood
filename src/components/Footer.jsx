import React from 'react'
import './Footer.css'

const VegIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="1" width="14" height="14" rx="2" stroke="#22C55E" strokeWidth="1.5" fill="none"/>
    <circle cx="8" cy="8" r="3.5" fill="#22C55E"/>
  </svg>
)

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <img src="/logo.jpg" alt="Decent Fast Food" className="footer-logo" />
            </div>
            <div>
              <h3 className="footer-name">Decent Fast Food</h3>
              <p className="footer-tagline">
                <VegIcon /> Pure Veg · Thakordwar Food Court · Laskana, Surat
              </p>
              <div className="footer-socials">
                <a href="https://www.instagram.com/decent_fastfood/" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
                  </svg>
                </a>
                <a href="https://www.swiggy.com/menu/960896?source=sharing" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Swiggy">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a href="https://share.google/A3B6CLMt0anWjTXuo" target="_blank" rel="noopener noreferrer" className="footer-social-link" aria-label="Google Maps">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="2"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-group-title">Quick Links</h4>
            <ul className="footer-links">
              {['home','menu','about','contact'].map(id => (
                <li key={id}>
                  <button onClick={() => scrollTo(id)} className="footer-link">
                    {id.charAt(0).toUpperCase() + id.slice(1)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-group-title">Order Online</h4>
            <ul className="footer-links">
              <li>
                <a href="https://www.swiggy.com/menu/960896?source=sharing" target="_blank" rel="noopener noreferrer" className="footer-link">
                  Swiggy Delivery
                </a>
              </li>
            </ul>
            <h4 className="footer-group-title" style={{marginTop:'20px'}}>Hours</h4>
            <ul className="footer-links">
              <li><span className="footer-hours">Mon–Fri: 3PM – 12:30AM</span></li>
              <li><span className="footer-hours">Sat–Sun: 3PM – 1:00AM</span></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-group-title">Contact</h4>
            <ul className="footer-links">
              <li>
                <a href="tel:+919879214210" className="footer-link footer-contact-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="footer-contact-icon">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.8"/>
                  </svg>
                  +91 98792 14210
                </a>
              </li>
              <li>
                <a href="tel:+919913302659" className="footer-link footer-contact-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="footer-contact-icon">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.8"/>
                  </svg>
                  +91 99133 02659
                </a>
              </li>
              <li>
                <a href="https://share.google/A3B6CLMt0anWjTXuo" target="_blank" rel="noopener noreferrer" className="footer-link footer-contact-link">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="footer-contact-icon">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.8"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.8"/>
                  </svg>
                  Get Directions
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p className="footer-copy">
            © {new Date().getFullYear()} Decent Fast Food. All rights reserved.
          </p>
          <p className="footer-made">
            Made by Aniket Antala.
          </p>
        </div>
      </div>
    </footer>
  )
}
