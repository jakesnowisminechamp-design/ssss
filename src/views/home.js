import React from 'react'

import Script from 'dangerous-html/react'
import { Helmet } from 'react-helmet'

import Navigation from '../components/navigation'
import GalleryLifestyleimg from '../components/gallery-lifestyleimg'
import Footer from '../components/footer'
import './home.css'

const Home = (props) => {
  return (
    <div className="home-container1">
      <Helmet>
        <title>Possible Content Shark</title>
        <meta property="og:title" content="Possible Content Shark" />
        <link
          rel="canonical"
          href="https://possible-content-shark-o2hxop.teleporthq.app/"
        />
      </Helmet>
      <Navigation locale={props?.locale ?? ''}></Navigation>
      <section className="hero-main">
        <div className="hero-main__background">
          <img
            src="https://images.pexels.com/photos/1201792/pexels-photo-1201792.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1500"
            alt="Fresh herbs in a modern kitchen"
            className="hero-main__image"
          />
          <div className="hero-main__scrim"></div>
        </div>
        <div className="hero-main__container">
          <div className="hero-main__content">
            <h1 className="hero-title">
              <span>{/*locale-HeroTitle_RrHwMc*/}</span>
            </h1>
            <p className="hero-subtitle">
              <span>{/*locale-HeroSubtitle_rQgV2N*/}</span>
            </p>
            <div className="hero-main__actions">
              <a href="#product">
                <div className="btn btn-primary btn-xl">
                  <span>
                    <span>{/*locale-text_4B0aP0*/}</span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="product" className="product-overview">
        <div className="product-overview__container">
          <div className="product-overview__card">
            <div className="product-overview__image-wrapper">
              <img src="/aqa3-600w.jpeg" alt="image" className="home-image1" />
            </div>
            <div className="product-overview__details">
              <h2 className="section-title">
                <span>{/*locale-SectionTitle_AMV-v4*/}</span>
              </h2>
              <div className="product-overview__price">
                <span>
                  <span>{/*locale-text_QKjMZy*/}</span>
                </span>
              </div>
              <p className="section-content">
                <span>{/*locale-SectionContent_Le2E9r*/}</span>
              </p>
              <ul className="product-overview__list">
                <li className="product-overview__list-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-leaf"
                  >
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                  </svg>
                  <span>
                    <span>{/*locale-text_GPhBSE*/}</span>
                  </span>
                </li>
                <li className="product-overview__list-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-sparkles"
                  >
                    <g
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    >
                      <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594zM20 2v4m2-2h-4"></path>
                      <circle cx="4" cy="20" r="2"></circle>
                    </g>
                  </svg>
                  <span>
                    <span>{/*locale-text_dKEkyR*/}</span>
                  </span>
                </li>
                <li className="product-overview__list-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-truck"
                  >
                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"></path>
                    <circle cx="7" cy="18" r="2"></circle>
                    <path d="M9 18h6"></path>
                    <circle cx="17" cy="18" r="2"></circle>
                    <path d="M19 18h1a1 1 0 0 0 1-1v-4.22a1 1 0 0 0-.293-.707L17.5 8.5h-3.5"></path>
                  </svg>
                  <span>
                    <span>{/*locale-text_nxDT4h*/}</span>
                  </span>
                </li>
              </ul>
              <button className="product-overview__cta btn btn-accent btn-lg">
                <span>{/*locale-Btn_SCUPUU*/}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="how-it-works">
        <div className="how-it-works__container">
          <div className="how-it-works__header">
            <h2 className="section-title">
              <span>{/*locale-SectionTitle_Wk_dsc*/}</span>
            </h2>
            <p className="section-subtitle">
              <span>{/*locale-SectionSubtitle_D4DrWO*/}</span>
            </p>
          </div>
          <div className="how-it-works__steps">
            <div className="how-it-works__step">
              <div className="how-it-works__icon-box">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M6 3a7 7 0 0 1 6.95 6.155A6.97 6.97 0 0 1 18 7h3a1 1 0 0 1 1 1v1a7 7 0 0 1-7 7h-2v4a1 1 0 0 1-2 0v-7H9a7 7 0 0 1-7-7V4a1 1 0 0 1 1-1z"
                    fill="currentColor"
                  ></path>
                </svg>
                <span className="how-it-works__number">
                  <span>{/*locale-HowItWorks__number_GWaRZz*/}</span>
                </span>
              </div>
              <h3 className="how-it-works__title">
                <span>{/*locale-HowItWorks__title_jFK9a7*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_ERggpT*/}</span>
              </p>
            </div>
            <div className="how-it-works__step">
              <div className="how-it-works__icon-box">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z"></path>
                  <path d="M6 12a5 5 0 0 1 6 0a5 5 0 0 0 6 0"></path>
                </svg>
                <span className="how-it-works__number">
                  <span>{/*locale-HowItWorks__number_j2W4ep*/}</span>
                </span>
              </div>
              <h3 className="how-it-works__title">
                <span>{/*locale-HowItWorks__title_I6fhz6*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_99aX1q*/}</span>
              </p>
            </div>
            <div className="how-it-works__step">
              <div className="how-it-works__icon-box">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8c0 5.5-4.78 10-10 10"></path>
                  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path>
                </svg>
                <span className="how-it-works__number">
                  <span>{/*locale-HowItWorks__number_SrAW2t*/}</span>
                </span>
              </div>
              <h3 className="how-it-works__title">
                <span>{/*locale-HowItWorks__title_Npw22y*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_KtgUYC*/}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="why-aquagrow">
        <div className="why-aquagrow__container">
          <div className="why-aquagrow__header">
            <h2 className="section-title">
              <span>{/*locale-SectionTitle_Rfqy1w*/}</span>
            </h2>
          </div>
          <div className="why-aquagrow__grid">
            <div className="why-aquagrow__item">
              <div className="why-aquagrow__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3 className="why-aquagrow__item-title">
                <span>{/*locale-WhyAquagrow__itemTitle_i2iKNx*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_h1qi_i*/}</span>
              </p>
            </div>
            <div className="why-aquagrow__item">
              <div className="why-aquagrow__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                </svg>
              </div>
              <h3 className="why-aquagrow__item-title">
                <span>{/*locale-WhyAquagrow__itemTitle_YQcRf5*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_iTaU0t*/}</span>
              </p>
            </div>
            <div className="why-aquagrow__item">
              <div className="why-aquagrow__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"></path>
                  <path d="M3 9V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4"></path>
                </svg>
              </div>
              <h3 className="why-aquagrow__item-title">
                <span>{/*locale-WhyAquagrow__itemTitle_CXwHf5*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_a1dZ1Q*/}</span>
              </p>
            </div>
            <div className="why-aquagrow__item">
              <div className="why-aquagrow__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path>
                  <path d="M4 6v12c0 1.1.9 2 2 2h14v-4"></path>
                  <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4Z"></path>
                </svg>
              </div>
              <h3 className="why-aquagrow__item-title">
                <span>{/*locale-WhyAquagrow__itemTitle_e_3Q_r*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_OhCaxg*/}</span>
              </p>
            </div>
            <div className="why-aquagrow__item">
              <div className="why-aquagrow__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"></path>
                  <path d="M2 7v13a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7"></path>
                  <path d="M12 22V7"></path>
                </svg>
              </div>
              <h3 className="why-aquagrow__item-title">
                <span>{/*locale-WhyAquagrow__itemTitle_Jztd63*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_QekQZ9*/}</span>
              </p>
            </div>
            <div className="why-aquagrow__item">
              <div className="why-aquagrow__icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
              <h3 className="why-aquagrow__item-title">
                <span>{/*locale-WhyAquagrow__itemTitle_C7agnE*/}</span>
              </h3>
              <p className="section-content">
                <span>{/*locale-SectionContent_T0skcN*/}</span>
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonials">
        <div className="testimonials__container">
          <div className="testimonials__header">
            <h2 className="section-title">
              <span>{/*locale-SectionTitle_x_OgCm*/}</span>
            </h2>
          </div>
          <div className="testimonials__grid">
            <div className="testimonials__item">
              <div className="testimonials__stars">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </div>
              <p className="section-content">
                <span>{/*locale-SectionContent_wATzRw*/}</span>
              </p>
              <span className="testimonials__author">
                <span>{/*locale-Testimonials__author_7R4-Mu*/}</span>
              </span>
            </div>
            <div className="testimonials__item">
              <div className="testimonials__stars">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </div>
              <p className="section-content">
                <span>{/*locale-SectionContent_CBdSoV*/}</span>
              </p>
              <span className="testimonials__author">
                <span>{/*locale-Testimonials__author_cDuJxh*/}</span>
              </span>
            </div>
            <div className="testimonials__item">
              <div className="testimonials__stars">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="var(--color-accent)"
                  stroke="var(--color-accent)"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </div>
              <p className="section-content">
                <span>{/*locale-SectionContent_sG1Iye*/}</span>
              </p>
              <span className="testimonials__author">
                <span>{/*locale-Testimonials__author_InPKRT*/}</span>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="gallery-lifestyle">
        <div className="gallery-lifestyle__grid">
          <div className="gallery-lifestyle__item">
            <img
              src="/aquagrow-400w.jpeg"
              alt="image"
              className="home-image2"
            />
          </div>
          <img src="/aqa1-400w.jpeg" alt="image" className="home-image3" />
          <div className="home-thq-gallery-lifestyleitem-elm2 gallery-lifestyle__item">
            <GalleryLifestyleimg
              locale={props?.locale ?? ''}
            ></GalleryLifestyleimg>
            <img src="/aqa2-400w.jpeg" alt="image" className="home-image4" />
            <img src="/aqa1-400w.jpeg" alt="image" className="home-image5" />
          </div>
          <div className="gallery-lifestyle__item">
            <img src="/aqa6-500w.jpeg" alt="image" className="home-image6" />
            <img
              src="https://play.teleporthq.io/static/svg/placeholders/no-image.svg"
              alt="image"
              className="home-image7"
            />
          </div>
          <div className="home-thq-gallery-lifestyleitem-elm4 gallery-lifestyle__item"></div>
          <div className="home-thq-gallery-lifestyleitem-elm5 gallery-lifestyle__item"></div>
          <div className="home-thq-gallery-lifestyleitem-elm6 gallery-lifestyle__item"></div>
        </div>
      </section>
      <section className="faq-section">
        <div className="faq-section__container">
          <h2 className="section-title">
            <span>{/*locale-SectionTitle_XaoUNB*/}</span>
          </h2>
          <div className="faq-section__list">
            <details className="faq-section__item">
              <summary className="faq-section__trigger">
                <span>
                  <span>{/*locale-text__L5hRL*/}</span>
                </span>
              </summary>
              <div className="faq-section__content">
                <p className="section-content">
                  <span>{/*locale-SectionContent_iL6P-t*/}</span>
                </p>
              </div>
            </details>
            <details className="faq-section__item">
              <summary className="faq-section__trigger">
                <span>
                  <span>{/*locale-text_7f4ti_*/}</span>
                </span>
              </summary>
              <div className="faq-section__content">
                <p className="section-content">
                  <span>{/*locale-SectionContent_l87SD1*/}</span>
                </p>
              </div>
            </details>
            <details className="faq-section__item">
              <summary className="faq-section__trigger">
                <span>
                  <span>{/*locale-text_-GmOj2*/}</span>
                </span>
              </summary>
              <div className="faq-section__content">
                <p className="section-content">
                  <span>{/*locale-SectionContent_0e9obt*/}</span>
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
      <section className="final-cta">
        <div className="final-cta__container">
          <div className="final-cta__card">
            <h2 className="section-title">
              <span>{/*locale-SectionTitle_rvQu-X*/}</span>
            </h2>
            <p className="section-content">
              <span>{/*locale-SectionContent_eQ9OtI*/}</span>
            </p>
            <div className="final-cta__price-tag">
              <span>
                <span>{/*locale-text_G2LJBz*/}</span>
              </span>
            </div>
            <div className="final-cta__actions">
              <button className="btn btn-primary btn-xl">
                <span>{/*locale-Btn_MRG2Pj*/}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="newsletter">
        <div className="newsletter__container">
          <div className="newsletter__content">
            <h2 className="section-title">
              <span>{/*locale-SectionTitle_afaA2a*/}</span>
            </h2>
            <p className="section-content">
              <span>{/*locale-SectionContent_5N9Zki*/}</span>
            </p>
            <form
              action="/submit"
              method="POST"
              data-form-id="86157c9a-cf95-4a83-98e2-46934201e4b7"
              className="newsletter__form"
            >
              <input
                type="email"
                placeholder="Twój adres e-mail"
                required="true"
                id="thq_textinput_GLxW"
                name="textinput"
                data-form-field-id="thq_textinput_GLxW"
                className="newsletter__input"
              />
              <button
                type="submit"
                id="thq_button_dGBb"
                name="button"
                data-form-field-id="thq_button_dGBb"
                className="btn btn-lg btn-secondary"
              >
                <span>{/*locale-Btn_zwKUAA*/}</span>
              </button>
            </form>
          </div>
        </div>
      </section>
      <div className="home-container2">
        <div className="home-container3">
          <Script
            html={`<style>
details[open] .faq-section__trigger::after {
  content: "-";
}
</style>`}
          ></Script>
        </div>
      </div>
      <div className="home-container4">
        <div className="home-container5">
          <Script
            html={`<script defer data-name="aquagrow-interactions">
(function(){
  // Simple intersection observer for subtle fade-in effects
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Apply to sections for a polished feel
  document.querySelectorAll(".why-aquagrow__item, .testimonials__item, .how-it-works__step").forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
    observer.observe(el)
  })

  // Handle newsletter "success" state
  const newsletterForm = document.querySelector(".newsletter__form")
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      // Allow native validation to run first
      if (newsletterForm.checkValidity()) {
        setTimeout(() => {
          const content = newsletterForm.closest(".newsletter__content")
          content.innerHTML = \`
            <h2 class="section-title" style="color: var(--color-primary)">Dziękujemy!</h2>
            <p class="section-content">Twój kod rabatowy został wysłany na podany adres e-mail.</p>
          \`
        }, 100)
      }
    })
  }
})()
</script>`}
          ></Script>
        </div>
      </div>
      <Footer locale={props?.locale ?? ''}></Footer>
      <a href="https://play.teleporthq.io/signup">
        <div aria-label="Sign up to TeleportHQ" className="home-container6">
          <svg
            width="24"
            height="24"
            viewBox="0 0 19 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="home-icon75"
          >
            <path
              d="M9.1017 4.64355H2.17867C0.711684 4.64355 -0.477539 5.79975 -0.477539 7.22599V13.9567C-0.477539 15.3829 0.711684 16.5391 2.17867 16.5391H9.1017C10.5687 16.5391 11.7579 15.3829 11.7579 13.9567V7.22599C11.7579 5.79975 10.5687 4.64355 9.1017 4.64355Z"
              fill="#B23ADE"
            ></path>
            <path
              d="M10.9733 12.7878C14.4208 12.7878 17.2156 10.0706 17.2156 6.71886C17.2156 3.3671 14.4208 0.649963 10.9733 0.649963C7.52573 0.649963 4.73096 3.3671 4.73096 6.71886C4.73096 10.0706 7.52573 12.7878 10.9733 12.7878Z"
              fill="#FF5C5C"
            ></path>
            <path
              d="M17.7373 13.3654C19.1497 14.1588 19.1497 15.4634 17.7373 16.2493L10.0865 20.5387C8.67402 21.332 7.51855 20.6836 7.51855 19.0968V10.5141C7.51855 8.92916 8.67402 8.2807 10.0865 9.07221L17.7373 13.3654Z"
              fill="#2874DE"
            ></path>
          </svg>
          <span className="home-text19">Built in TeleportHQ</span>
        </div>
      </a>
    </div>
  )
}

export default Home
