import React, { useState, useRef, useEffect } from 'react'
import { menuCategories } from '../data/menuData.js'
import './MenuSection.css'

const VegIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="veg-icon">
    <rect x="1" y="1" width="14" height="14" rx="2" stroke="#22C55E" strokeWidth="1.5" fill="none"/>
    <circle cx="8" cy="8" r="3.5" fill="#22C55E"/>
  </svg>
)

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

function MenuCard({ item, index }) {
  const [ref, inView] = useInView(0.1)
  const [imgError, setImgError] = useState(false)

  return (
    <div
      ref={ref}
      className={`menu-card ${inView ? 'visible' : ''} ${item.special ? 'special' : ''}`}
      style={{ transitionDelay: `${(index % 4) * 0.07}s` }}
    >
      {item.special && <div className="special-badge">⭐ Special</div>}
      <div className="menu-card-img-wrap">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            className="menu-card-img"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="menu-card-img-fallback">🍽️</div>
        )}
        <div className="menu-card-overlay"></div>
      </div>
      <div className="menu-card-body">
        <div className="menu-card-top">
          <VegIcon />
          <p className="menu-card-name">{item.name}</p>
        </div>
        <div className="menu-card-price">
          <span className="rupee">₹</span>
          <span className="amount">{item.price}</span>
        </div>
      </div>
    </div>
  )
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [headerRef, headerInView] = useInView(0.1)
  const tabsRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const checkScroll = () => {
    const el = tabsRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 8)
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8)
  }

  useEffect(() => {
    const el = tabsRef.current
    if (!el) return
    checkScroll()
    el.addEventListener('scroll', checkScroll, { passive: true })
    window.addEventListener('resize', checkScroll)
    return () => {
      el.removeEventListener('scroll', checkScroll)
      window.removeEventListener('resize', checkScroll)
    }
  }, [])

  const scrollTabs = (dir) => {
    const el = tabsRef.current
    if (!el) return
    el.scrollBy({ left: dir * 160, behavior: 'smooth' })
  }

  const filtered = menuCategories.filter(cat =>
    activeCategory === 'all' || cat.id === activeCategory
  ).map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0)

  return (
    <div className="menu-section">
      <div className="menu-section-inner">
        <div ref={headerRef} className={`section-header ${headerInView ? 'visible' : ''}`}>
          <span className="section-tag">Our Menu</span>
          <h2 className="section-title">
            Pure Veg <span className="text-red">Delights</span>
          </h2>
          <p className="section-desc">Every dish crafted with the finest ingredients — 100% vegetarian, always fresh.</p>
        </div>

        <div className="menu-search-wrap">
          <div className="menu-search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="8" stroke="var(--text-mid)" strokeWidth="2"/>
              <path d="M21 21l-4.35-4.35" stroke="var(--text-mid)" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <input
              type="text"
              placeholder="Search any dish..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="menu-search-input"
            />
            {search && (
              <button className="clear-search" onClick={() => setSearch('')}>✕</button>
            )}
          </div>
        </div>

        <div className="category-tabs-outer">
          {canScrollLeft && (
            <button className="tab-scroll-btn tab-scroll-left" onClick={() => scrollTabs(-1)} aria-label="Scroll left">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
          <div className="category-tabs-wrap" ref={tabsRef}>
            <div className="category-tabs">
              <button
                className={`cat-tab ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => setActiveCategory('all')}
              >
                All Items
              </button>
              {menuCategories.map(cat => (
                <button
                  key={cat.id}
                  className={`cat-tab ${activeCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className="cat-tab-icon">{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
          {canScrollRight && (
            <button className="tab-scroll-btn tab-scroll-right" onClick={() => scrollTabs(1)} aria-label="Scroll right">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <span>🔍</span>
            <p>No items found for "<strong>{search}</strong>"</p>
          </div>
        ) : (
          filtered.map((cat) => (
            <div key={cat.id} className="menu-category">
              <div className="cat-header">
                <div className="cat-icon-wrap">
                  <span className="cat-icon">{cat.icon}</span>
                </div>
                <div>
                  <h3 className="cat-name">{cat.name}</h3>
                  <p className="cat-desc">{cat.description}</p>
                </div>
                <div className="cat-count">{cat.items.length} items</div>
              </div>
              <div className="menu-grid">
                {cat.items.map((item, idx) => (
                  <MenuCard key={item.name} item={item} index={idx} />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
