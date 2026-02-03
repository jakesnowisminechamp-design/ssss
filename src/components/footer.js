import React from 'react'

import Script from 'dangerous-html/react'

import './footer.css'

const Footer = (props) => {
  return (
    <div className="footer-container1">
      <footer className="footer-wrapper">
        <div className="footer-container">
          <div className="footer-header">
            <div className="footer-brand">
              <div className="footer-logo-group">
                <div className="footer-logo-icon">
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
                <span className="footer-brand-name">
                  <span>{/*locale-FooterBrandName_0in4Op*/}</span>
                </span>
              </div>
              <p className="footer-brand-tagline section-content">
                <span>{/*locale-SectionContent_nTdFMX*/}</span>
              </p>
            </div>
            <div className="footer-newsletter">
              <span className="footer-newsletter-label section-subtitle">
                <span>{/*locale-SectionSubtitle_6EuJPQ*/}</span>
              </span>
              <form
                action="/subscribe"
                method="POST"
                data-form-id="f1afddbd-4f39-40df-bec0-d3f8d1628c8f"
                className="footer-newsletter-form"
              >
                <div className="footer-input-group">
                  <input
                    type="email"
                    placeholder="Your email address"
                    required="true"
                    id="thq_textinput_PMk7"
                    name="textinput"
                    data-form-field-id="thq_textinput_PMk7"
                    className="footer-email-input"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    id="thq_button_pPgD"
                    name="button"
                    data-form-field-id="thq_button_pPgD"
                    className="footer-submit-btn btn btn-primary"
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
                        d="M5 12h14m-7-7l7 7l-7 7"
                      ></path>
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="footer-main-grid">
            <div className="footer-column">
              <h3 className="footer-column-title section-subtitle">
                <span>{/*locale-SectionSubtitle_4QSFTl*/}</span>
              </h3>
              <ul className="footer-link-list">
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_MtOTc8*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_oKve-a*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_RtYQ5i*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_RMeRh6*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h3 className="footer-column-title section-subtitle">
                <span>{/*locale-SectionSubtitle_W2LGkP*/}</span>
              </h3>
              <ul className="footer-link-list">
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_5av994*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_V3iIeO*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_NiGWVe*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
                <li className="footer-link-item">
                  <a href="#">
                    <div className="footer-link">
                      <span>
                        <span>{/*locale-text_0Zn0yz*/}</span>
                      </span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-column">
              <h3 className="footer-column-title section-subtitle">
                <span>{/*locale-SectionSubtitle_obWrjr*/}</span>
              </h3>
              <address className="footer-address">
                <p className="footer-contact-info section-content">
                  <span>{/*locale-SectionContent_OaMQny*/}</span>
                </p>
                <p className="footer-contact-info section-content">
                  <span>{/*locale-SectionContent_ZJvNQX*/}</span>
                </p>
              </address>
              <div className="footer-social-links">
                <a href="#">
                  <div aria-label="Instagram" className="footer-social-icon">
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
                        <rect
                          width="20"
                          height="20"
                          x="2"
                          y="2"
                          rx="5"
                          ry="5"
                        ></rect>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01"></path>
                      </g>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div aria-label="Facebook" className="footer-social-icon">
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
                        d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                      ></path>
                    </svg>
                  </div>
                </a>
                <a href="#">
                  <div aria-label="Twitter" className="footer-social-icon">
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
                        d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6c2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4c-.9-4.2 4-6.6 7-3.8c1.1 0 3-1.2 3-1.2"
                      ></path>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-legal">
              <span className="footer-copyright">
                <span>{/*locale-FooterCopyright_2vcl5f*/}</span>
              </span>
              <div className="footer-legal-links">
                <a href="#">
                  <div className="footer-legal-link">
                    <span>
                      <span>{/*locale-text_ibYbFk*/}</span>
                    </span>
                  </div>
                </a>
                <a href="#">
                  <div className="footer-legal-link">
                    <span>
                      <span>{/*locale-text_0QeSYQ*/}</span>
                    </span>
                  </div>
                </a>
              </div>
            </div>
            <div className="footer-payment-badges">
              <div title="Visa" className="footer-payment-placeholder"></div>
              <div
                title="Mastercard"
                className="footer-payment-placeholder"
              ></div>
              <div title="PayPal" className="footer-payment-placeholder"></div>
            </div>
          </div>
        </div>
      </footer>
      <div className="footer-container2">
        <div className="footer-container3">
          <Script
            html={`<script defer data-name="footer-logic">
(function(){
  // Minimal JS for form visual feedback
  const footerForm = document.querySelector(".footer-newsletter-form")
  if (footerForm) {
    footerForm.addEventListener("submit", (e) => {
      const emailInput = footerForm.querySelector(".footer-email-input")
      if (emailInput.checkValidity()) {
        // Native submission would happen, this is for UX feedback
        const btn = footerForm.querySelector(".footer-submit-btn")
        const originalSvg = btn.innerHTML

        // Visual success state
        btn.style.backgroundColor = "#2ecc71"
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'

        setTimeout(() => {
          btn.style.backgroundColor = ""
          btn.innerHTML = originalSvg
          emailInput.value = ""
        }, 3000)
      }
    })
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
    </div>
  )
}

export default Footer
