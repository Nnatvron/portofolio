
import { useEffect, useRef } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

import { QRCodeSVG } from "qrcode.react";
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

        {/* ABOUT INFORMATION */}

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

          {/* ACTION BUTTONS */}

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

        {/* DEVELOPER ID CARD */}

        <div
          className={AboutCSS.about_img}
          data-aos="fade-left"
          data-aos-delay="250"
        >
          <div className={AboutCSS.id_card}>

            {/* CARD HEADER */}

            <div className={AboutCSS.id_card_header}>
              <div className={AboutCSS.id_brand}>
                <span className={AboutCSS.id_logo}>N</span>

                <div>
                  <strong>Natravell Sitra</strong>
                  <small>PERSONAL DEVELOPER CARD</small>
                </div>
              </div>

              <div className={AboutCSS.id_status}>
                <span></span>
                AVAILABLE
              </div>
            </div>

            {/* PORTRAIT */}

            <div className={AboutCSS.id_portrait}>
              <div className={AboutCSS.id_portrait_glow}></div>

              <img
                src="/images/natravell-profile.jpg"
                alt="Natravell Sitra"
                className={AboutCSS.id_photo}
              />

              <div className={AboutCSS.id_photo_overlay}></div>

              <div className={AboutCSS.id_photo_number}>
                PROFILE / 001
              </div>
            </div>

            {/* IDENTITY */}

            <div className={AboutCSS.id_identity}>
              <span className={AboutCSS.id_caption}>
                THIS IS ME
              </span>

              <h3>Natravell Sitra</h3>

              <div className={AboutCSS.id_profession}>
                <span>&lt;/&gt;</span>
                Front-End Web Developer
              </div>
            </div>

            {/* DETAILS */}

            <div className={AboutCSS.id_details}>
              <div className={AboutCSS.id_detail}>
                <i className="fa-solid fa-graduation-cap"></i>
                <span>
                  <strong>Education</strong>
                  Universitas Bina Sarana Informatika
                  <small>S1 Teknologi Informasi</small>
                </span>
              </div>

              <div className={AboutCSS.id_detail}>
                <i className="fa-solid fa-location-dot"></i>
                <span>
                  <strong>Location</strong>
                  Bekasi, Indonesia
                </span>
              </div>

              <div className={AboutCSS.id_detail}>
                <i className="fa-solid fa-globe"></i>
                <span>
                  <strong>Portfolio</strong>
                  natravellsitra.vercel.app
                </span>
              </div>
            </div>

            {/* SKILLS */}

            <div className={AboutCSS.id_skills}>
              <div className={AboutCSS.id_section_title}>
                <span></span>
                TECH STACK
              </div>

              <div className={AboutCSS.id_tech_icons}>
                <i className="fa-brands fa-react" title="React"></i>
                <i className="fa-brands fa-js" title="JavaScript"></i>
                <i className="fa-brands fa-css3-alt" title="CSS"></i>
                <i className="fa-brands fa-html5" title="HTML"></i>
                <i className="fa-brands fa-php" title="PHP"></i>
                <i className="fa-brands fa-node-js" title="Node.js"></i>
                <i className="fa-brands fa-github" title="GitHub"></i>
              </div>
            </div>

            {/* QR CODE */}

            <div className={AboutCSS.id_footer}>
              <div className={AboutCSS.id_motto}>
                <strong>BUILD. CODE. INNOVATE.</strong>
                <small>Turning ideas into digital experiences.</small>
              </div>

              <div className={AboutCSS.id_qr}>
                <QRCodeSVG
                  value="https://natravellsitra.vercel.app/"
                  size={66}
                  bgColor="#ffffff"
                  fgColor="#111111"
                  level="H"
                  includeMargin={false}
                />
                <small>SCAN MY PORTFOLIO</small>
              </div>
            </div>

            <div className={AboutCSS.id_bottom_line}></div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
