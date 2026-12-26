
import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import {
  Home,
  Code2,
  UserRound,
  FolderGit2,
  MessageCircle,
  Sun,
  Moon,
} from "lucide-react";

import styles from "./Nav.module.css";

const navItems = [
  { label: "Home", href: "#home", icon: Home },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "About", href: "#about", icon: UserRound },
  { label: "Project", href: "#service", icon: FolderGit2 },
  { label: "Live Chat", href: "#contact", icon: MessageCircle },
];

export default function Nav() {
  const [active, setActive] = useState("#home");
  const [visible, setVisible] = useState(false);

  const [isLight, setIsLight] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.dataset.theme === "light"
  );

  const [indicator, setIndicator] = useState({
    x: 0,
    y: 0,
    width: 46,
    height: 46,
  });

  const navRef = useRef(null);

  /* NAVBAR ENTRANCE */
  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 150);

    return () => clearTimeout(timer);
  }, []);

  /* ACTIVE SECTION DETECTION */
  useEffect(() => {
    const handleScroll = () => {
      const marker = window.innerHeight * 0.4;
      let currentSection = "#home";

      navItems.forEach((item) => {
        const section = document.querySelector(item.href);

        if (!section) return;

        if (section.getBoundingClientRect().top <= marker) {
          currentSection = item.href;
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* LIQUID INDICATOR POSITION */
  useLayoutEffect(() => {
    const nav = navRef.current;

    if (!nav) return;

    let frame;

    const updateIndicator = () => {
      const activeItem = nav.querySelector(
        `.${styles.active}`
      );

      if (!activeItem) return;

      const navRect = nav.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();

      const label = activeItem.querySelector(
        `.${styles.navLabel}`
      );

      const labelRect = label?.getBoundingClientRect();

      // Lebar merah mengikuti ikon + teks aktif.
      // Posisi awal indikator tetap mengikuti posisi ikon.
      const indicatorWidth = labelRect
        ? labelRect.right - itemRect.left
        : itemRect.width;

      setIndicator({
        x: itemRect.left - navRect.left,
        y: itemRect.top - navRect.top,
        width: indicatorWidth,
        height: itemRect.height,
      });
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateIndicator);
    };

    scheduleUpdate();

    const activeItem = nav.querySelector(
      `.${styles.active}`
    );

    const label = activeItem?.querySelector(
      `.${styles.navLabel}`
    );

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleUpdate)
        : null;

    observer?.observe(nav);

    if (activeItem) {
      observer?.observe(activeItem);
    }

    if (label) {
      observer?.observe(label);
    }

    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();

      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [active]);

  /* NAVIGATION */
  const handleClick = (e, href) => {
    e.preventDefault();

    const section = document.querySelector(href);

    if (!section) return;

    setActive(href);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.pushState(null, "", href);
  };

  /* THEME */
  const toggleTheme = () => {
    const nextTheme = !isLight;

    setIsLight(nextTheme);

    document.documentElement.dataset.theme = nextTheme
      ? "light"
      : "dark";
  };

  return (
    <header
      className={`${styles.header} ${
        visible ? styles.slideIn : ""
      } ${isLight ? styles.light : ""}`}
    >
      <div className={styles.sidebarWrapper}>
        {/* THEME BUTTON */}
        <button
          type="button"
          className={styles.themeButton}
          onClick={toggleTheme}
          aria-label={
            isLight
              ? "Switch to dark mode"
              : "Switch to light mode"
          }
          title={isLight ? "Dark Mode" : "Light Mode"}
        >
          {isLight ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>

        {/* NAVIGATION */}
        <nav
          ref={navRef}
          className={styles.pillNav}
          aria-label="Main navigation"
        >
          {/* SHARED RED INDICATOR */}
          <span
            className={styles.liquidIndicator}
            aria-hidden="true"
            style={{
              width: `${indicator.width}px`,
              height: `${indicator.height}px`,
              transform: `translate3d(${indicator.x}px, ${indicator.y}px, 0)`,
            }}
          />

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) =>
                  handleClick(e, item.href)
                }
                className={`${styles.navItem} ${
                  isActive ? styles.active : ""
                }`}
                aria-label={item.label}
                aria-current={
                  isActive ? "page" : undefined
                }
                title={item.label}
              >
                {/* ICON */}
                <span className={styles.iconWrapper}>
                  <Icon
                    size={21}
                    strokeWidth={1.9}
                  />
                </span>

                {/* LABEL */}
                <span className={styles.navLabel}>
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
