import React, { useRef, useEffect, useState } from 'react'
import './ContactSection.css'

function useInView(threshold = 0.1) {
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

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/decent_fastfood/',
    color: '#E1306C',
    bgColor: 'rgba(225,48,108,0.08)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
    handle: '@decent_fastfood',
    desc: 'Follow us for daily specials & updates',
  },
  {
    name: 'Swiggy',
    href: 'https://www.swiggy.com/menu/960896?source=sharing',
    color: '#FC8019',
    bgColor: 'rgba(252,128,25,0.08)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    handle: 'Order on Swiggy',
    desc: 'Delivered hot to your doorstep',
  },
  {
    name: 'Google Maps',
    href: 'https://share.google/A3B6CLMt0anWjTXuo',
    color: '#4285F4',
    bgColor: 'rgba(66,133,244,0.08)',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    handle: 'Find Us on Maps',
    desc: 'Thakordwar Food Court, Laskana, Surat',
  },
]

export default function ContactSection() {
  const [headerRef, headerInView] = useInView(0.1)
  const [socialRef, socialInView] = useInView(0.1)
  const [mapRef, mapInView] = useInView(0.1)

  return (
    <div className="contact-section">
      <div className="contact-inner">
        <div ref={headerRef} className={`section-header ${headerInView ? 'visible' : ''}`}>
          <span className="section-tag">Find Us</span>
          <h2 className="section-title">
            Get in <span className="text-red">Touch</span>
          </h2>
          <p className="section-desc">Reach us by phone, follow us on social media, or order online — we're always just a tap away.</p>
        </div>

        {/* Phone Cards */}
        <div className="phone-cards">
          <a href="tel:+919879214210" className="phone-card">
            <div className="phone-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <div className="phone-card-label">Primary</div>
              <div className="phone-card-number">+91 98792 14210</div>
            </div>
            <div className="phone-card-arrow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
          <a href="tel:+919913302659" className="phone-card">
            <div className="phone-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <div className="phone-card-label">Secondary</div>
              <div className="phone-card-number">+91 99133 02659</div>
            </div>
            <div className="phone-card-arrow">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </a>
        </div>

        {/* Social Links */}
        <div ref={socialRef} className={`social-cards ${socialInView ? 'visible' : ''}`}>
          {socialLinks.map((link, i) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              style={{
                '--card-color': link.color,
                '--card-bg': link.bgColor,
                transitionDelay: `${i * 0.1}s`
              }}
            >
              <div className="social-icon">{link.icon}</div>
              <div className="social-info">
                <div className="social-name">{link.name}</div>
                <div className="social-handle">{link.handle}</div>
                <div className="social-desc">{link.desc}</div>
              </div>
              <div className="social-arrow">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Map Embed */}
        <div ref={mapRef} className={`map-wrap ${mapInView ? 'visible' : ''}`}>
          <div className="map-header">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="var(--red)" strokeWidth="2" />
              <circle cx="12" cy="10" r="3" stroke="var(--red)" strokeWidth="2" />
            </svg>
            <div>
              <h4>Our Location</h4>
              <p>Thakordwar Food Court, Laskana, Surat, Gujarat</p>
            </div>
            <a
              href="https://share.google/A3B6CLMt0anWjTXuo"
              target="_blank"
              rel="noopener noreferrer"
              className="map-open-btn"
            >
              Open in Maps
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M7 17L17 7M17 7H7M17 7v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
          <div className="map-embed-container">
            {/* <iframe
              title="Decent Fast Food Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.2!2d72.8777!3d21.1702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDEwJzEyLjciTiA3MsKwNTInMzkuNyJF!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe> */}

            <iframe
              title="Decent Fast Food Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d220.8992832267031!2d72.94046852894601!3d21.25680090703055!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04588d41c8b15%3A0xfcdd428ee3554efa!2sDecent%20fastfood!5e1!3m2!1sen!2sin!4v1776062396103!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>  
          </div>
        </div>
      </div>
    </div>
  )
}
