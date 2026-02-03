import React from 'react'

import Script from 'dangerous-html/react'

import './navigation.css'

const Navigation = (props) => {
  return (
    <div className="navigation-container1">
      <nav id="main-nav" className="navigation-wrapper">
        <div className="navigation-container">
          <a href="/">
            <div aria-label="AquaGrow Home" className="navigation-logo">
              <div className="navigation-logo-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                  </g>
                </svg>
              </div>
              <span className="navigation-brand-name">
                <span>{/*locale-NavigationBrandName_kLouRt*/}</span>
              </span>
            </div>
          </a>
          <div className="navigation-desktop-links">
            <a href="#how-it-works">
              <div className="navigation-link">
                <span>
                  <span>{/*locale-text_lpAC5K*/}</span>
                </span>
              </div>
            </a>
            <a href="#whats-inside">
              <div className="navigation-link">
                <span>
                  <span>{/*locale-text_RnRjhJ*/}</span>
                </span>
              </div>
            </a>
            <a href="#why-choose-us">
              <div className="navigation-link">
                <span>
                  <span>{/*locale-text_daU5r2*/}</span>
                </span>
              </div>
            </a>
            <a href="#faq">
              <div className="navigation-link">
                <span>
                  <span>{/*locale-text_C3TdlV*/}</span>
                </span>
              </div>
            </a>
          </div>
          <div className="navigation-actions">
            <button
              aria-label="View shopping cart"
              className="navigation-cart-btn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <g
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                >
                  <circle cx="8" cy="21" r="1"></circle>
                  <circle cx="19" cy="21" r="1"></circle>
                  <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
                </g>
              </svg>
              <span className="navigation-thq-navigation-cart-badge-elm">
                <span>{/*locale-NavigationCartBadge_NUr5pL*/}</span>
              </span>
            </button>
            <a href="#product">
              <div className="navigation-cta btn btn-primary btn-sm">
                <span>
                  <span>{/*locale-text_6nn_cw*/}</span>
                </span>
              </div>
            </a>
            <button
              id="mobile-toggle"
              aria-expanded="false"
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
              className="navigation-mobile-toggle"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>
      <div
        id="mobile-menu"
        aria-hidden="true"
        className="navigation-mobile-overlay"
      >
        <div className="navigation-mobile-header">
          <a href="/">
            <div aria-label="AquaGrow Home" className="navigation-logo">
              <div className="navigation-logo-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <g
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                  </g>
                </svg>
              </div>
              <span className="navigation-brand-name">
                <span>{/*locale-NavigationBrandName_cNoTiV*/}</span>
              </span>
            </div>
          </a>
          <button
            id="mobile-close"
            aria-label="Close menu"
            className="navigation-mobile-close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <g
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              >
                <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                <path d="m9 15l3-3l3 3m-6-6l3 3l3-3"></path>
              </g>
            </svg>
          </button>
        </div>
        <div className="navigation-mobile-content">
          <div className="navigation-mobile-links">
            <a href="#how-it-works">
              <div className="navigation-mobile-link">
                <span>
                  <span>{/*locale-text_tvP5B0*/}</span>
                </span>
              </div>
            </a>
            <a href="#whats-inside">
              <div className="navigation-mobile-link">
                <span>
                  <span>{/*locale-text_YKPZyW*/}</span>
                </span>
              </div>
            </a>
            <a href="#why-choose-us">
              <div className="navigation-mobile-link">
                <span>
                  <span>{/*locale-text_gRJ-vJ*/}</span>
                </span>
              </div>
            </a>
            <a href="#reviews">
              <div className="navigation-mobile-link">
                <span>
                  <span>{/*locale-text_Rfe9py*/}</span>
                </span>
              </div>
            </a>
            <a href="#faq">
              <div className="navigation-mobile-link">
                <span>
                  <span>{/*locale-text_XdDIeM*/}</span>
                </span>
              </div>
            </a>
          </div>
          <div className="navigation-mobile-footer">
            <a href="#product">
              <div className="navigation-mobile-cta btn btn-primary btn-lg">
                <span>
                  <span>{/*locale-text_RhF21b*/}</span>
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className="navigation-container2">
        <div className="navigation-container3">
          <Script
            html={`<script defer data-name="navigation-logic">
(function(){
  const nav = document.getElementById("main-nav")
  const mobileToggle = document.getElementById("mobile-toggle")
  const mobileClose = document.getElementById("mobile-close")
  const mobileMenu = document.getElementById("mobile-menu")
  const mobileLinks = document.querySelectorAll(".navigation-mobile-link")

  let lastScrollY = window.scrollY

  const toggleMenu = (isOpen) => {
    mobileMenu.setAttribute("aria-hidden", !isOpen)
    mobileToggle.setAttribute("aria-expanded", isOpen)
    document.body.style.overflow = isOpen ? "hidden" : ""
  }

  mobileToggle.addEventListener("click", () => toggleMenu(true))
  mobileClose.addEventListener("click", () => toggleMenu(false))

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false))
  })

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY

    if (currentScrollY > 100) {
      if (currentScrollY > lastScrollY) {
        nav.style.transform = "translateY(-100%)"
      } else {
        nav.style.transform = "translateY(0)"
        nav.style.backgroundColor = "var(--color-surface)"
      }
    } else {
      nav.style.transform = "translateY(0)"
      nav.style.backgroundColor = "color-mix(in oklab, var(--color-surface) 95%, transparent)"
    }

    lastScrollY = currentScrollY
  })

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileMenu.getAttribute("aria-hidden") === "false") {
      toggleMenu(false)
    }
  })
})()
</script>`}
          ></Script>
        </div>
      </div>
    </div>
  )
}

export default Navigation
