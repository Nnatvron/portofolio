
import React, { useEffect, useRef } from "react";

import AOS from "aos";
import "aos/dist/aos.css";

import HeaderCSS from "./../Header/Header.module.css";

function Header() {
  const cursorRef = useRef(null);
  const orbCanvasRef = useRef(null);

  // =================================
  // AOS
  // =================================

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

  // =================================
  // INTERACTIVE PARTICLE ORB
  // =================================

  useEffect(() => {
    const canvas = orbCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame;
    let width = 0;
    let height = 0;
    let time = 0;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const particles = [];

    const PARTICLE_COUNT = 2400;

    // Fibonacci sphere distribution
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);

      const theta = goldenAngle * i;

      particles.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        seed: Math.random() * Math.PI * 2,
        size: Math.random() * 1.2 + 0.35,
      });
    }

    // Canvas resolution
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    // Mouse interaction
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      mouse.active =
        mouse.x >= 0 &&
        mouse.x <= rect.width &&
        mouse.y >= 0 &&
        mouse.y <= rect.height;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // =================================
    // ANIMATION
    // =================================

    const render = () => {
      time += 0.008;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      const radius = Math.min(width, height) * 0.39;

      // Sphere rotation
      const rotationY = time * 0.16;
      const rotationX = Math.sin(time * 0.3) * 0.12;

      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);

      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);

      // =================================
      // MOUSE DIRECTION MAPPING
      // =================================

      let mouseX = 0;
      let mouseY = 0;
      let mouseZ = 1;

      if (mouse.active) {
        let screenX = (mouse.x - centerX) / radius;
        let screenY = (mouse.y - centerY) / radius;

        const distance = Math.sqrt(
          screenX * screenX + screenY * screenY
        );

        if (distance > 1) {
          screenX /= distance;
          screenY /= distance;
        }

        const screenZ = Math.sqrt(
          Math.max(
            0,
            1 - screenX * screenX - screenY * screenY
          )
        );

        // Inverse rotation X
        const inverseY =
          screenY * cosX + screenZ * sinX;

        const inverseZ =
          -screenY * sinX + screenZ * cosX;

        // Inverse rotation Y
        mouseX =
          screenX * cosY + inverseZ * sinY;

        mouseY = inverseY;

        mouseZ =
          -screenX * sinY + inverseZ * cosY;
      }

      const projected = [];

      // =================================
      // PARTICLE POSITION
      // =================================

      particles.forEach((particle) => {
        let x = particle.x;
        let y = particle.y;
        let z = particle.z;

        // Natural organic waves
        const organicWave =
          Math.sin(x * 8 + time * 2 + particle.seed) *
          Math.cos(y * 7 - time * 1.5) *
          0.018;

        const flowingWave =
          Math.sin(
            x * 12 + y * 8 + z * 10 - time * 2.5
          ) * 0.012;

        // Mouse ripple interaction
        const dot = Math.max(
          -1,
          Math.min(
            1,
            x * mouseX + y * mouseY + z * mouseZ
          )
        );

        const angle = Math.acos(dot);

        const influence = mouse.active
          ? Math.exp(-angle * 3.8)
          : 0;

        const ripple =
          Math.sin(angle * 24 - time * 5) *
          influence *
          0.095;

        const mousePush = influence * 0.035;

        const displacement =
          organicWave +
          flowingWave +
          ripple +
          mousePush;

        const scale = 1 + displacement;

        x *= scale;
        y *= scale;
        z *= scale;

        // Rotate around Y
        const rotatedX = x * cosY - z * sinY;
        const rotatedZ = x * sinY + z * cosY;

        // Rotate around X
        const finalY =
          y * cosX - rotatedZ * sinX;

        const finalZ =
          y * sinX + rotatedZ * cosX;

        // Perspective
        const perspective = 2.8 / (2.8 - finalZ);

        const screenX =
          centerX + rotatedX * radius * perspective;

        const screenY =
          centerY + finalY * radius * perspective;

        projected.push({
          x: screenX,
          y: screenY,
          z: finalZ,
          size: particle.size * perspective,
          influence,
          seed: particle.seed,
        });
      });

      // Draw back particles first
      projected.sort((a, b) => a.z - b.z);

      // =================================
      // PARTICLE GLOW
      // =================================

      projected.forEach((p) => {
        const depth = (p.z + 1) / 2;

        const alpha = 0.12 + depth * 0.85;

        const glow = p.influence * 0.8;

        const particleSize =
          p.size * (1 + glow * 1.5);

        const red = Math.floor(120 + depth * 135);
        const green = Math.floor(5 + glow * 12);
        const blue = Math.floor(15 + glow * 20);

        ctx.beginPath();

        ctx.fillStyle = `rgba(
          ${red},
          ${green},
          ${blue},
          ${alpha}
        )`;

        ctx.arc(
          p.x,
          p.y,
          particleSize,
          0,
          Math.PI * 2
        );

        ctx.fill();

        // Glowing particles
        if (depth > 0.35 && (p.seed * 100) % 9 < 1.5) {
          ctx.beginPath();

          ctx.fillStyle = `rgba(255, 35, 55, ${
            alpha * 0.45
          })`;

          ctx.arc(
            p.x,
            p.y,
            particleSize * 2.5,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }
      });

      // =================================
      // FLOWING PARTICLE STREAKS
      // =================================

      ctx.lineWidth = 0.55;

      for (let i = 0; i < projected.length; i += 3) {
        const p = projected[i];
        const next = projected[i + 1];

        if (!next) continue;

        const distance = Math.hypot(
          p.x - next.x,
          p.y - next.y
        );

        if (distance < 5.5 && p.z > -0.1) {
          ctx.beginPath();

          ctx.strokeStyle = `rgba(255, 35, 55, ${
            0.08 + p.influence * 0.2
          })`;

          ctx.moveTo(p.x, p.y);
          ctx.lineTo(next.x, next.y);

          ctx.stroke();
        }
      }

      // =================================
      // OUTER AMBIENT GLOW
      // =================================

      const glow = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.3,
        centerX,
        centerY,
        radius * 1.2
      );

      glow.addColorStop(0, "rgba(120, 0, 15, 0)");
      glow.addColorStop(0.7, "rgba(120, 0, 20, 0.035)");
      glow.addColorStop(1, "rgba(120, 0, 20, 0)");

      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      animationFrame = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrame);

      resizeObserver.disconnect();

      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  // =================================
  // MAGNETIC SMOOTH + CUSTOM CURSOR
  // =================================

  useEffect(() => {
    const lerp = (start, end, amount) =>
      (1 - amount) * start + end * amount;

    const handleMouseMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;

      document.documentElement.style.setProperty(
        "--mouse-x",
        `${x}px`
      );

      document.documentElement.style.setProperty(
        "--mouse-y",
        `${y}px`
      );

      // HERO BUTTON MAGNETIC
      document
        .querySelectorAll(`.${HeaderCSS.hero_btns} button`)
        .forEach((btn) => {
          const rect = btn.getBoundingClientRect();

          const btnX = rect.left + rect.width / 2;
          const btnY = rect.top + rect.height / 2;

          const dist = Math.hypot(x - btnX, y - btnY);

          if (dist < 150) {
            const targetX = (x - btnX) * 0.07;
            const targetY = (y - btnY) * 0.07;

            const current = btn.style.transform.match(
              /-?\d+\.?\d*/g
            );

            const currentX = current
              ? parseFloat(current[0])
              : 0;

            const currentY = current
              ? parseFloat(current[1])
              : 0;

            const nextX = lerp(currentX, targetX, 0.15);
            const nextY = lerp(currentY, targetY, 0.15);

            btn.style.transform =
              `translate(${nextX}px, ${nextY}px)`;
          } else {
            btn.style.transform = "translate(0px, 0px)";
          }
        });

      // SOCIAL ICON MAGNETIC
      document
        .querySelectorAll(`.${HeaderCSS.social_icons} i`)
        .forEach((icon) => {
          const rect = icon.getBoundingClientRect();

          const iconX = rect.left + rect.width / 2;
          const iconY = rect.top + rect.height / 2;

          const dist = Math.hypot(x - iconX, y - iconY);

          if (dist < 120) {
            const targetX = (x - iconX) * 0.06;
            const targetY = (y - iconY) * 0.06;

            const current = icon.style.transform.match(
              /-?\d+\.?\d*/g
            );

            const currentX = current
              ? parseFloat(current[0])
              : 0;

            const currentY = current
              ? parseFloat(current[1])
              : 0;

            const nextX = lerp(currentX, targetX, 0.15);
            const nextY = lerp(currentY, targetY, 0.15);

            icon.style.transform =
              `translate(${nextX}px, ${nextY}px)`;
          } else {
            icon.style.transform = "translate(0px, 0px)";
          }
        });

      // CUSTOM CURSOR
      if (cursorRef.current) {
        cursorRef.current.style.transform =
          `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // =================================
  // RENDER
  // =================================

  return (
    <section id="home" className={HeaderCSS.hero}>
      {/* CUSTOM CURSOR */}
      <div
        ref={cursorRef}
        className={HeaderCSS.cursor}
      />

      <div className={HeaderCSS.hero_container}>
        <div className={HeaderCSS.hero_info}>
          {/* INTRO LABEL */}
          <span
            className={HeaderCSS.hero_eyebrow}
            data-aos="fade-down"
            data-aos-delay="150"
          >
            <span className={HeaderCSS.eyebrow_line}></span>
            HELLO, I'M
          </span>

          {/* NAME */}
          <h1
            className={HeaderCSS.hero_name}
            data-aos="fade-down"
            data-aos-delay="250"
          >
            Natravell Sitra
            <span className={HeaderCSS.name_dot}>.</span>
          </h1>

          {/* NAME ACCENT */}
          <div
            className={HeaderCSS.name_accent}
            data-aos="fade-right"
            data-aos-delay="350"
          />

          {/* SUBTITLE */}
          <h2
            data-aos="fade-down"
            data-aos-delay="400"
          >
            FRONT-END WEB DEVELOPER
          </h2>

          {/* DESCRIPTION */}
          <p
            className={HeaderCSS.hero_description}
            data-aos="fade-up"
            data-aos-delay="500"
          >
            I create modern, responsive, and interactive web
            experiences. Turning ideas into digital products
            through clean design and thoughtful development.
          </p>

          {/* QUOTE */}
          <p
            className={HeaderCSS.hero_quote}
            data-aos="fade-up"
            data-aos-delay="600"
          >
            “The sky is the limit for those who
            are not afraid to fly.”
          </p>

          {/* SOCIAL ICONS */}
          <div
            className={HeaderCSS.social_icons}
            data-aos="fade-up"
            data-aos-delay="700"
          >
            <a
              href="https://www.instagram.com/natar.05"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a
              href="https://www.facebook.com/natra.natra.3154/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="fa-brands fa-facebook"></i>
            </a>

            <a
              href="https://www.linkedin.com/in/natravell-sitra-99994829b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <i className="fa-brands fa-linkedin"></i>
            </a>

            <a
              href="https://github.com/Nnatvron"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className="fa-brands fa-github"></i>
            </a>
          </div>

          {/* BUTTONS */}
          <div className={HeaderCSS.hero_btns}>
            <a
              href="https://wa.me/6285882494679"
              target="_blank"
              rel="noopener noreferrer"
              data-aos="fade-up"
              data-aos-delay="800"
            >
              <button>Hire Me</button>
            </a>

<a
  href="#service"
  onClick={(e) => {
    e.preventDefault();

    document.getElementById("service")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }}
  data-aos="fade-up"
  data-aos-delay="900"
>
  <button type="button">Explore Projects</button>
</a>
          </div>
        </div>

        {/* INTERACTIVE PARTICLE ORB */}
        <div
          className={HeaderCSS.hero_img}
          data-aos="fade-down"
          data-aos-delay="150"
        >
          <div className={HeaderCSS.orb_scene}>
            <canvas
              ref={orbCanvasRef}
              className={HeaderCSS.orb_canvas}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Header;
