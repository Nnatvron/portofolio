
import React, { useEffect } from "react";

import "./../Skills/StatsAndTechStack.css";

import AOS from "aos";
import "aos/dist/aos.css";

import LogoLoop from "../LogoLoop/LogoLoop";

/* ================================
   STAT CARD
================================= */

const StatCard = ({ number, label, icon, delay, index }) => {
  return (
    <div
      className="stat-card"
      data-aos="zoom-in-up"
      data-aos-delay={delay}
    >
      <div className="stat-card-top">
        <span className="stat-index">
          0{index + 1}
        </span>

        <span className="stat-icon">
          {icon}
        </span>
      </div>

      <div className="stat-number">
        {number}
      </div>

      <div className="stat-label">
        {label}
      </div>

      <div className="stat-card-line" />
      <div className="stat-card-glow" />
    </div>
  );
};

/* ================================
   MAIN COMPONENT
================================= */

function StatsAndTechStack() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-out-cubic",
      once: false,
      mirror: true,
      offset: 100,
      anchorPlacement: "top-bottom",
    });

    AOS.refresh();
  }, []);

  /* ================================
     STATS DATA
  ================================= */

  const stats = [
    {
      number: "13+",
      label: "CERTIFICATES",
      icon: "🏆",
    },
    {
      number: "9+",
      label: "PROJECTS",
      icon: "💼",
    },
    {
      number: "3+",
      label: "YEARS EXP",
      icon: "⚡",
    },
    {
      number: "9+",
      label: "CLIENTS",
      icon: "👥",
    },
  ];

  /* ================================
     TECH STACK
  ================================= */

  const techLogos = [
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
      alt: "HTML",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
      alt: "CSS",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
      alt: "JavaScript",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
      alt: "React",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
      alt: "Tailwind CSS",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
      alt: "Node.js",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      alt: "GitHub",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
      alt: "Vercel",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
      alt: "Firebase",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vite/vite-original.svg",
      alt: "Vite",
    },
    {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
      alt: "VS Code",
    },
  ];

  return (
    <div className="fullscreen-container" id="skills">
      <div className="enhanced-wrapper">

        {/* JOURNEY HEADER */}

        <section className="section-header">
          <span
            className="section-eyebrow"
            data-aos="fade-down"
            data-aos-delay="100"
          >
            <span className="eyebrow-line" />
            MY EXPERIENCE
            <span className="eyebrow-line" />
          </span>

          <h1
            className="section-title"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            My Journey In <span>Numbers.</span>
          </h1>

          <p
            className="section-subtitle"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Passionate developer with growing expertise
            in modern web technologies.
          </p>
        </section>

        {/* STATS */}

        <section className="stats-section">
          <div className="stats-container">
            {stats.map((stat, index) => (
              <StatCard
                key={stat.label}
                number={stat.number}
                label={stat.label}
                icon={stat.icon}
                index={index}
                delay={100 + index * 120}
              />
            ))}
          </div>
        </section>

        {/* TECH STACK HEADER */}

        <section className="technical-skill-section">
          <span
            className="section-eyebrow"
            data-aos="fade-down"
            data-aos-delay="100"
          >
            <span className="eyebrow-line" />
            TOOLS I WORK WITH
            <span className="eyebrow-line" />
          </span>

          <h3
            className="technical-skill-title"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            My Tech <span>Stack.</span>
          </h3>

          <p
            className="tech-subtitle"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Technologies and tools behind my creative process.
          </p>
        </section>

        {/* TECH ECOSYSTEM */}

        <section className="tech-section">
          <div className="tech-stack-shell">

            <div
              className="tech-shell-top"
              data-aos="fade-down"
              data-aos-delay="150"
            >
              <div className="tech-shell-label">
                <span className="tech-status-dot" />
                TECHNOLOGY ECOSYSTEM
              </div>

              <span className="tech-shell-count">
                11 TOOLS
              </span>
            </div>

            <div
              className="tech-logo-area"
              data-aos="zoom-in"
              data-aos-delay="250"
            >
              <LogoLoop
                logos={techLogos}
                speed={25}
                height={40}
                gap={45}
                pauseOnHover={true}
                fadeOut={true}
                className="tech-logo-loop"
              />
            </div>

            <div
              className="tech-shell-bottom"
              data-aos="fade-up"
              data-aos-delay="350"
            >
              <span>DESIGN</span>

              <span className="tech-bottom-divider" />

              <span>DEVELOPMENT</span>

              <span className="tech-bottom-divider" />

              <span>DEPLOYMENT</span>
            </div>

          </div>
        </section>

        {/* BACKGROUND ELEMENTS */}

        <div
          className="background-elements"
          aria-hidden="true"
        >
          <div className="floating-element element-1" />
          <div className="floating-element element-2" />
          <div className="floating-element element-3" />
        </div>

      </div>
    </div>
  );
}

export default StatsAndTechStack;
