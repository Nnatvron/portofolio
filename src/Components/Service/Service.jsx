
import React, { useEffect, useState } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

import { AnimatePresence, motion } from "framer-motion";

import ServiceCSS from "./../Service/Service.module.css";

function Service() {
  const [activeCert, setActiveCert] = useState(null);
  const [showAllCerts, setShowAllCerts] = useState(false);

  // =========================
  // AOS INITIALIZATION
  // =========================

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

  // =========================
  // PROJECT DATA
  // =========================

  const services = [
    {
      image: "/projects/QR CODE GENERATOR.png",
      title: "QR CODE GENERATOR",
      category: "WEB APPLICATION",
      desc: "QR Code Generator adalah website yang memungkinkan pengguna membuat QR code dari teks atau link.",
      tech: ["React", "JavaScript", "CSS"],
      link: "https://qrcodeditor.vercel.app/",
    },
    {
      image: "/projects/IT SUPPORT BEKASI.png",
      title: "IT SUPPORT BEKASI",
      category: "BUSINESS WEBSITE",
      desc: "Website IT Support Bekasi untuk layanan jasa IT di Bekasi.",
      tech: ["React", "Tailwind CSS"],
      link: "https://itsupportbekasi.vercel.app/",
    },
    {
      image: "/projects/UBUNTU SERVER.png",
      title: "UBUNTU SERVER",
      category: "SYSTEM ADMINISTRATION",
      desc: "Tutorial membangun Ubuntu Server menggunakan VirtualBox.",
      tech: ["Ubuntu", "VirtualBox", "Apache"],
      link: "https://ubuntu-natar.vercel.app/",
    },
    {
      image: "/projects/UBSI ONE.png",
      title: "UBSI ONE+",
      category: "ACADEMIC PLATFORM",
      desc: "Platform layanan akademik terpusat untuk mahasiswa UBSI.",
      tech: ["React", "Firebase"],
      link: "https://ubsioneplus.vercel.app/",
    },
    {
      image: "/projects/UNFOLLOW TRACKER INSTAGRAM.png",
      title: "UNFOLLOW TRACKER INSTAGRAM",
      category: "WEB APPLICATION",
      desc: "Website untuk mengecek akun Instagram yang tidak follow back dan memantau daftar unfollowers.",
      tech: ["React", "JavaScript"],
      link: "https://unfollowtrackersinstagram.vercel.app/",
    },
    {
      image: "/projects/SMART STUDY HUB.png",
      title: "SMART STUDY HUB",
      category: "EDUCATION PLATFORM",
      desc: "Smart Study Hub adalah platform belajar berbasis AI yang mengintegrasikan ringkasan materi, presentasi otomatis, latihan soal, flashcard, dan alat produktivitas untuk membantu proses belajar menjadi lebih cepat dan terorganisir.",
      tech: ["React", "AI", "Education"],
      link: "https://smartsstudyhub.vercel.app/",
    },
    {
      image: "/projects/NATARA HUB.png",
      title: "NATARA HUB",
      category: "LEARNING PLATFORM",
      desc: "Platform belajar dan materi kuliah yang membantu mahasiswa mengakses materi, progress belajar, quiz, bookmark, dan berbagai kebutuhan akademik dalam satu tempat.",
      tech: ["React", "Firebase"],
      link: "https://natara-hub.vercel.app/",
    },
    {
      image: "/projects/CHEMISTRY LABS.png",
      title: "CHEMISTRY LABS",
      category: "EDUCATION WEBSITE",
      desc: "Website edukasi interaktif yang dirancang untuk membantu pelajar memahami ilmu kimia melalui materi terstruktur, mulai dari konsep dasar, struktur atom, sistem periodik unsur, hingga reaksi kimia. Dilengkapi tabel periodik interaktif yang menyajikan informasi setiap unsur untuk memberikan pengalaman belajar yang lebih menarik dan informatif.",
      tech: ["React", "JavaScript", "CSS"],
      link: "https://chemistrylabs.vercel.app/",
    },
    {
      image: "/projects/PINTARA.png",
      title: "PINTARA",
      category: "PPDB MANAGEMENT SYSTEM",
      desc: "PINTARA merupakan platform pendaftaran peserta didik baru (PPDB) berbasis web yang memudahkan calon siswa melakukan registrasi, mengelola biodata, dan mengunggah dokumen persyaratan secara online. Dilengkapi dashboard khusus siswa dan admin untuk mengelola pendaftaran, verifikasi dokumen, pengumuman, serta hasil seleksi.",
      tech: ["React", "PHP", "MySQL"],
      link: "https://pintaraa.vercel.app/",
    },
  ];

  // =========================
  // CERTIFICATE DATA
  // =========================

  const certificates = [
    {
      id: "innovating-with-ai",
      title: "Innovating with AI",
      org: "Plan International Indonesia",
      year: "23 December 2025",
      image: "/ai.jpg",
    },
    {
      id: "datascience",
      title: "Data Science",
      org: "Dicoding",
      year: "24 November 2024",
      image: "/data-scientist.jpg",
    },
    {
      id: "cyber-security",
      title: "Cyber Security",
      org: "Cisco Networking Academy",
      year: "2025",
      image: "/cybersecurity.jpg",
    },
    {
      id: "basic-ai",
      title: "Basic AI",
      org: "Dicoding",
      year: "11 December 2025",
      image: "/dasar-ai.jpg",
    },
    {
      id: "data-science-python",
      title: "Data Science With Python",
      org: "DQLab",
      year: "04 December 2024",
      image: "/data-scientist-python.jpg",
    },
    {
      id: "html",
      title: "HTML",
      org: "Mimo",
      year: "18 October 2024",
      image: "/hmtl-mimo.jpg",
    },
    {
      id: "field-practice",
      title: "Field Practice",
      org: "PT. Asiatek Global Solusi",
      year: "05 July 2024",
      image: "/pkl.jpg",
    },
    {
      id: "basic-sql",
      title: "Basic Structured Query Language",
      org: "Dicoding",
      year: "10 January 2025",
      image: "/sql.jpg",
    },
    {
      id: "barista",
      title: "Barista",
      org: "Pintarnya",
      year: "18 May 2025",
      image: "/barista.jpg",
    },
    {
      id: "social-media-specialist",
      title: "Social Media Specialist",
      org: "Pintarnya",
      year: "24 March 2025",
      image: "/social-media.jpg",
    },
  ];

  const displayedCerts = showAllCerts
    ? certificates
    : certificates.slice(0, 6);

  // =========================
  // CLOSE MODAL WITH ESCAPE
  // =========================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // =========================
  // RENDER
  // =========================

  return (
    <section id="service" className={ServiceCSS.service}>
      {/* BACKGROUND EFFECTS */}

      <div className={ServiceCSS.backgroundGlow} />
      <div className={ServiceCSS.backgroundGrid} />

      <div className={ServiceCSS.contentWrapper}>
        {/* MAIN HEADER */}

        <div className={ServiceCSS.header}>
          <span
            className={ServiceCSS.eyebrow}
            data-aos="fade-down"
            data-aos-delay="100"
          >
            <span className={ServiceCSS.eyebrowLine} />
            MY CREATIVE JOURNEY
          </span>

          <h2
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Works <span>&</span> Achievements
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="300"
          >
            A collection of digital experiences I've built
            and milestones I've achieved along the way.
          </p>
        </div>

        {/* PROJECTS */}

        <div className={ServiceCSS.projectsSection}>
          <div className={ServiceCSS.sectionHeading}>
            <div>
              <span
                className={ServiceCSS.sectionNumber}
                data-aos="fade-right"
                data-aos-delay="100"
              >
                01 / SELECTED WORKS
              </span>

              <h3
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Projects
              </h3>
            </div>

            <span
              className={ServiceCSS.sectionCount}
              data-aos="fade-left"
              data-aos-delay="250"
            >
              {String(services.length).padStart(2, "0")} PROJECTS
            </span>
          </div>

          <div className={ServiceCSS.projectsGrid}>
            {services.map((project, index) => (
              <motion.article
                key={project.title}
                className={ServiceCSS.projectCard}
                data-aos="fade-up"
                data-aos-delay={Math.min(index * 80, 400)}
                whileHover={{ y: -7 }}
                transition={{ duration: 0.3 }}
              >
                {/* PROJECT IMAGE PREVIEW */}

                <div className={ServiceCSS.projectVisual}>
                  <span className={ServiceCSS.projectIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <img
                    src={project.image}
                    alt={`${project.title} Preview`}
                    className={ServiceCSS.projectPreview}
                    loading="lazy"
                  />

                  <div className={ServiceCSS.projectVisualOverlay}>
                    <span>{project.category}</span>
                  </div>
                </div>

                {/* PROJECT INFORMATION */}

                <div className={ServiceCSS.projectInfo}>
                  <span className={ServiceCSS.projectCategory}>
                    {project.category}
                  </span>

                  <h4>{project.title}</h4>

                  <p>{project.desc}</p>

                  <div className={ServiceCSS.techList}>
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={ServiceCSS.projectLink}
                  >
                    Explore Project

                    <i
                      className="fa-solid fa-arrow-up-right-from-square"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* CERTIFICATES */}

        <div className={ServiceCSS.certificatesSection}>
          <div className={ServiceCSS.sectionHeading}>
            <div>
              <span
                className={ServiceCSS.sectionNumber}
                data-aos="fade-right"
                data-aos-delay="100"
              >
                02 / LEARNING JOURNEY
              </span>

              <h3
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Certificates
              </h3>
            </div>

            <span
              className={ServiceCSS.sectionCount}
              data-aos="fade-left"
              data-aos-delay="250"
            >
              {String(certificates.length).padStart(2, "0")} CERTIFICATES
            </span>
          </div>

          <div className={ServiceCSS.certificatesGrid}>
            {displayedCerts.map((cert, index) => (
              <motion.button
                key={cert.id}
                type="button"
                className={ServiceCSS.certificateCard}
                data-aos="fade-up"
                data-aos-delay={Math.min(index * 70, 350)}
                onClick={() => setActiveCert(cert)}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                aria-label={`View certificate ${cert.title}`}
              >
                <div className={ServiceCSS.certificateImageWrap}>
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                  />

                  <span className={ServiceCSS.certificateOverlay}>
                    <i className="fa-solid fa-expand" />
                    View Certificate
                  </span>
                </div>

                <div className={ServiceCSS.certificateInfo}>
                  <div>
                    <h4>{cert.title}</h4>
                    <p>{cert.org}</p>
                  </div>

                  <span className={ServiceCSS.certificateYear}>
                    {cert.year}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {certificates.length > 6 && (
            <button
              type="button"
              className={ServiceCSS.certificatesToggle}
              data-aos="fade-up"
              data-aos-delay="400"
              onClick={() => setShowAllCerts((prev) => !prev)}
            >
              {showAllCerts
                ? "Show Less"
                : "View All Certificates"}

              <i
                className={`fa-solid ${
                  showAllCerts
                    ? "fa-arrow-up"
                    : "fa-arrow-right"
                }`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>

      {/* CERTIFICATE MODAL */}

      <AnimatePresence>
        {activeCert && (
          <motion.div
            className={ServiceCSS.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              className={ServiceCSS.modalWrapper}
              initial={{ scale: 0.88, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className={ServiceCSS.modalImage}
              />

              <div className={ServiceCSS.modalCaption}>
                <span>{activeCert.org}</span>
                <h3>{activeCert.title}</h3>
                <p>{activeCert.year}</p>
              </div>

              <button
                type="button"
                className={ServiceCSS.closeBtn}
                onClick={() => setActiveCert(null)}
                aria-label="Close certificate preview"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Service;
