
import { useEffect, useRef } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

import AboutCSS from "./../About/About.module.css";

function About() {
  const buttonRef = useRef(null);

  useEffect(() => {
AOS.init({
  duration: 850,
  easing: "ease-out-cubic",
  once: false,
  mirror: true,
  offset: 100,
  anchorPlacement: "top-bottom",
  debounceDelay: 50,
  throttleDelay: 99,
});

    const handleMouseMove = (e) => {
      if (!buttonRef.current) return;

      const rect = buttonRef.current.getBoundingClientRect();

      const btnX = rect.left + rect.width / 2;
      const btnY = rect.top + rect.height / 2;

      const distance = Math.hypot(
        e.clientX - btnX,
        e.clientY - btnY
      );

      const magnetStrength = 0.01;

      if (distance < 150) {
        buttonRef.current.style.transform = `
          translate(
            ${(e.clientX - btnX) * magnetStrength}px,
            ${(e.clientY - btnY) * magnetStrength}px
          )
          scale(1.04)
        `;

        buttonRef.current.style.boxShadow =
          "0 0 25px rgba(255,49,49,0.55)";
      } else {
        buttonRef.current.style.transform =
          "translate(0, 0) scale(1)";

        buttonRef.current.style.boxShadow =
          "0 0 10px rgba(255,49,49,0.35)";
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section id="about" className={AboutCSS.about_section}>
      <div className={AboutCSS.about}>

        {/* ================= ABOUT INFORMATION ================= */}

        <div className={AboutCSS.about_info}>

          <div
            className={AboutCSS.about_eyebrow}
            data-aos="fade-down"
            data-aos-delay="100"
          >
            <span className={AboutCSS.eyebrow_line}></span>
            ABOUT ME / FRONT-END DEVELOPER
          </div>

          <h2
            className={AboutCSS.about_title}
            data-aos="fade-up"
            data-aos-delay="180"
          >
            Crafting Digital
            <br />
            Experiences Through
            <br />
            <span>Code & Creativity.</span>
          </h2>

          <h3
            className={AboutCSS.about_name}
            data-aos="fade-up"
            data-aos-delay="280"
          >
            I'm <span>Natravell Sitra</span>
          </h3>

          <p
            className={AboutCSS.about_description}
            data-aos="fade-up"
            data-aos-delay="380"
          >
            Saya adalah Natravell Sitra, mahasiswa Teknologi
            Informasi yang memiliki ketertarikan besar pada
            pengembangan Front-End dan dunia teknologi.
            Saya senang membangun pengalaman digital yang
            modern, responsif, dan interaktif, sekaligus
            terus mengembangkan kemampuan melalui berbagai
            proyek dan eksplorasi teknologi baru.
          </p>

          {/* ================= ACTION BUTTONS ================= */}

          <div
            className={AboutCSS.about_actions}
            data-aos="fade-up"
            data-aos-delay="480"
          >
            <a
              href="https://drive.google.com/file/d/1lOODIbOYgh33GgpdqDM9V1oXQ1CudlDw/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className={AboutCSS.download_button}
              ref={buttonRef}
            >
              Download CV
              <span>↗</span>
            </a>

            <a
              href="#service"
              className={AboutCSS.explore_button}
              onClick={(e) => {
                e.preventDefault();

                document.getElementById("service")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }}
            >
              Explore Projects
              <span>↗</span>
            </a>
          </div>

          <div
            className={AboutCSS.about_meta}
            data-aos="fade-up"
            data-aos-delay="580"
          >
            <span>BASED IN INDONESIA</span>
            <span className={AboutCSS.meta_separator}></span>
            <span>INFORMATION TECHNOLOGY</span>
          </div>

        </div>

        {/* ================= PORTRAIT PLACEHOLDER ================= */}

        <div
          className={AboutCSS.about_img}
          data-aos="fade-left"
          data-aos-delay="250"
        >
          <div className={AboutCSS.portrait_frame}>

            <div className={AboutCSS.portrait_grid}></div>

            <div className={AboutCSS.portrait_glow}></div>

            <div className={AboutCSS.portrait_placeholder}>
              <div className={AboutCSS.placeholder_content}>
                <span className={AboutCSS.placeholder_number}>
                  001
                </span>

                <div className={AboutCSS.placeholder_icon}>
                  <span></span>
                  <span></span>
                </div>

                <p>PORTRAIT</p>
                <small>IMAGE WILL BE PLACED HERE</small>
              </div>
            </div>

            <div className={AboutCSS.portrait_label}>
              <span className={AboutCSS.portrait_status}></span>
              DEVELOPER PROFILE
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
