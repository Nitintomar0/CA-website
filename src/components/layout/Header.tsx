"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  Menu,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { firm, services } from "@/data/site";
import { NavbarMountedContext } from "./NavbarContext";
import "./HeaderGlass.css";

interface HeaderProps {
  isRoot?: boolean;
}

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ isRoot = false }: HeaderProps) {
  const rootMounted = useContext(NavbarMountedContext);
  const pathname = usePathname() || "/";

  // When PageTransitionShell mounts the persistent Header in RootLayout,
  // page-level <Header /> imports cleanly yield to avoid duplicate navbars.
  if (!isRoot && rootMounted) {
    return null;
  }

  return <HeaderContent pathname={pathname} />;
}

function HeaderContent({ pathname }: { pathname: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [mobileServicesPath, setMobileServicesPath] = useState<string | null>(null);

  const megaOpen = megaPath === pathname;
  const mobileOpen = mobilePath === pathname;
  const mobileServicesOpen = mobileServicesPath === pathname;

  const setMegaOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMegaPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === "function" ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  const setMobileOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobilePath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === "function" ? next(current) : next;
        return resolved ? pathname : null;
      });
      setMobileServicesPath(null);
    },
    [pathname]
  );

  const setMobileServicesOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setMobileServicesPath((prevPath) => {
        const current = prevPath === pathname;
        const resolved = typeof next === "function" ? next(current) : next;
        return resolved ? pathname : null;
      });
    },
    [pathname]
  );

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMegaMenu = useCallback(() => {
    clearCloseTimer();
    setMegaOpen(true);
  }, [clearCloseTimer, setMegaOpen]);

  const scheduleMegaClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 150);
  }, [clearCloseTimer, setMegaOpen]);

  // Sync scroll state (State A: top dark frosted glass -> State B: scrolled ivory frosted glass)
  useEffect(() => {
    const syncScroll = () => {
      const next = window.scrollY > 28;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    const raf = requestAnimationFrame(syncScroll);
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", syncScroll);
    };
  }, [pathname]);

  // Outside click closes mega menu
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (
        frameRef.current &&
        !frameRef.current.contains(event.target as Node)
      ) {
        setMegaOpen(false);
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [setMegaOpen]);

  // Lock body scroll when full-screen mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  // Clean up timer on unmount
  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const isServicesActive = pathname.startsWith("/services");
  const isHomeActive = pathname === "/";
  const isAboutActive = isActivePath(pathname, "/about");
  const isNewsActive = isActivePath(pathname, "/news");
  const isCareersActive = isActivePath(pathname, "/careers");
  const isContactActive = isActivePath(pathname, "/contact");

  return (
    <>
      <header
        className={`vhdr ${isScrolled ? "vhdr--scrolled" : "vhdr--top"}`}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setMegaOpen(false);
            setMobileOpen(false);
            servicesTriggerRef.current?.focus();
          }
        }}
      >
        <div
          ref={frameRef}
          className="vhdr__frame"
          onMouseLeave={scheduleMegaClose}
        >
          <div className="vhdr__bar">
            {/* Brand Logo (Transparent light on dark glass, dark navy on ivory glass) */}
            <Link
              href="/"
              className="vhdr__logo"
              aria-label="VRA Associates — Chartered Accountants homepage"
              onClick={() => {
                setMegaOpen(false);
                setMobileOpen(false);
              }}
            >
              <Image
                src="/images/vra-logo-light.png"
                alt="VRA Associates — Chartered Accountants"
                width={1852}
                height={278}
                priority
                className="vhdr__logo-img vhdr__logo-img--light"
              />
              <Image
                src="/images/vra-logo-dark.png"
                alt=""
                width={1852}
                height={278}
                priority
                aria-hidden="true"
                className="vhdr__logo-img vhdr__logo-img--dark"
              />
            </Link>

            {/* Desktop Center Links */}
            <nav className="vhdr__nav" aria-label="Primary navigation">
              <Link
                href="/"
                className={`vhdr__link ${isHomeActive ? "is-active" : ""}`}
                aria-current={isHomeActive ? "page" : undefined}
                onClick={() => setMegaOpen(false)}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`vhdr__link ${isAboutActive ? "is-active" : ""}`}
                aria-current={isAboutActive ? "page" : undefined}
                onClick={() => setMegaOpen(false)}
              >
                About
              </Link>

              <div
                className={`vhdr__dropdown ${megaOpen ? "is-open" : ""}`}
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleMegaClose}
              >
                <button
                  ref={servicesTriggerRef}
                  type="button"
                  className={`vhdr__trigger ${isServicesActive ? "is-active" : ""}`}
                  aria-expanded={megaOpen}
                  aria-haspopup="true"
                  aria-controls="services-mega-menu"
                  onClick={() => setMegaOpen((prev) => !prev)}
                  onFocus={openMegaMenu}
                >
                  <span>Services</span>
                  <ChevronDown
                    size={14}
                    strokeWidth={1.85}
                    aria-hidden="true"
                    className="vhdr__chevron"
                  />
                </button>
              </div>

              <Link
                href="/news"
                className={`vhdr__link ${isNewsActive ? "is-active" : ""}`}
                aria-current={isNewsActive ? "page" : undefined}
                onClick={() => setMegaOpen(false)}
              >
                News
              </Link>

              <Link
                href="/careers"
                className={`vhdr__link ${isCareersActive ? "is-active" : ""}`}
                aria-current={isCareersActive ? "page" : undefined}
                onClick={() => setMegaOpen(false)}
              >
                Careers
              </Link>

              <Link
                href="/contact"
                className={`vhdr__link ${isContactActive ? "is-active" : ""}`}
                aria-current={isContactActive ? "page" : undefined}
                onClick={() => setMegaOpen(false)}
              >
                Contact
              </Link>
            </nav>

            {/* Right Actions: Circular Phone Icon + Champagne-Gold Let's Talk CTA + Mobile Trigger */}
            <div className="vhdr__actions">
              <a
                href={`tel:${firm.contactPhone}`}
                className="vhdr__phone-btn"
                aria-label={`Call VRA Associates on ${firm.contactPhone}`}
                title={firm.contactPhone}
              >
                <Phone size={16} strokeWidth={1.9} aria-hidden="true" />
              </a>

              <Link
                href="/contact"
                className="vhdr__cta"
                onClick={() => setMegaOpen(false)}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={15} strokeWidth={2.1} aria-hidden="true" />
              </Link>

              <button
                type="button"
                className="vhdr__menu-btn"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setMegaOpen(false);
                }}
              >
                {mobileOpen ? (
                  <X size={20} strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Menu size={20} strokeWidth={1.9} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Frosted Glass Services Mega Menu */}
          <AnimatePresence>
            {megaOpen ? (
              <motion.div
                id="services-mega-menu"
                role="menu"
                aria-label="VRA Associates Services"
                className="vhdr-mega"
                onMouseEnter={openMegaMenu}
                onMouseLeave={scheduleMegaClose}
                initial={{ opacity: 0, y: 10, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.992 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="vhdr-mega__intro">
                  <div className="vhdr-mega__intro-bg" aria-hidden="true">
                    <Image
                      src="/images/insights/featured-tax.webp"
                      alt=""
                      fill
                      sizes="320px"
                    />
                    <div className="vhdr-mega__intro-scrim" />
                  </div>

                  <div className="vhdr-mega__intro-content">
                    <h2 className="vhdr-mega__intro-title">
                      Our
                      <span>Services</span>
                    </h2>
                    <p className="vhdr-mega__intro-copy">
                      Comprehensive financial, compliance and advisory solutions
                      for your business.
                    </p>
                  </div>

                  <Link
                    href="/services"
                    className="vhdr-mega__all-btn"
                    aria-label="Explore all services"
                    onClick={() => setMegaOpen(false)}
                  >
                    <ArrowRight size={17} strokeWidth={2.1} aria-hidden="true" />
                  </Link>
                </div>

                <div className="vhdr-mega__grid">
                  {services.map((service) => {
                    const ServiceIcon = service.Icon;
                    const active = pathname === `/services/${service.slug}`;
                    return (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        role="menuitem"
                        className={`vhdr-mega__item ${active ? "is-active" : ""}`}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMegaOpen(false)}
                      >
                        <span className="vhdr-mega__item-left">
                          <span className="vhdr-mega__icon" aria-hidden="true">
                            <ServiceIcon size={16} strokeWidth={1.7} />
                          </span>
                          <span className="vhdr-mega__title">{service.title}</span>
                        </span>
                        <ChevronRight
                          size={15}
                          strokeWidth={1.7}
                          aria-hidden="true"
                          className="vhdr-mega__chev"
                        />
                      </Link>
                    );
                  })}

                  <Link
                    href="/services"
                    role="menuitem"
                    className={`vhdr-mega__item ${
                      pathname === "/services" ? "is-active" : ""
                    }`}
                    aria-current={pathname === "/services" ? "page" : undefined}
                    onClick={() => setMegaOpen(false)}
                  >
                    <span className="vhdr-mega__item-left">
                      <span className="vhdr-mega__icon" aria-hidden="true">
                        <BriefcaseBusiness size={16} strokeWidth={1.7} />
                      </span>
                      <span className="vhdr-mega__title">
                        All Advisory &amp; Practice Areas
                      </span>
                    </span>
                    <ChevronRight
                      size={15}
                      strokeWidth={1.7}
                      aria-hidden="true"
                      className="vhdr-mega__chev"
                    />
                  </Link>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      {/* Open Full-Screen Midnight Navy Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="vhdr-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setMobileOpen(false);
              }
            }}
          >
            <svg
              className="vhdr-mobile-drawer__waves"
              viewBox="0 0 400 220"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 170 C 120 110, 260 210, 410 110"
                stroke="#C5A66A"
                strokeWidth="1.2"
                strokeOpacity="0.45"
              />
              <path
                d="M0 195 C 140 135, 280 225, 410 138"
                stroke="#C5A66A"
                strokeWidth="0.9"
                strokeOpacity="0.28"
              />
            </svg>

            <div className="vhdr-mobile-drawer__top">
              <Link
                href="/"
                className="vhdr-mobile-drawer__logo"
                onClick={() => setMobileOpen(false)}
              >
                <Image
                  src="/images/vra-logo-light.png"
                  alt="VRA Associates — Chartered Accountants"
                  width={1852}
                  height={278}
                />
              </Link>
              <button
                type="button"
                className="vhdr-mobile-drawer__close"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
              >
                <X size={20} strokeWidth={1.9} />
              </button>
            </div>

            <nav className="vhdr-mobile-drawer__nav" aria-label="Mobile links">
              <div className="vhdr-mob-row">
                <Link
                  href="/"
                  className={`vhdr-mob-link ${isHomeActive ? "is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Home</span>
                </Link>
                {isHomeActive ? <span className="vhdr-mob-active-bar" /> : null}
              </div>

              <div className="vhdr-mob-row">
                <Link
                  href="/about"
                  className={`vhdr-mob-link ${isAboutActive ? "is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>About</span>
                  <ChevronRight size={20} strokeWidth={1.6} aria-hidden="true" />
                </Link>
                {isAboutActive ? <span className="vhdr-mob-active-bar" /> : null}
              </div>

              <div className="vhdr-mob-row">
                <button
                  type="button"
                  className={`vhdr-mob-link ${isServicesActive ? "is-active" : ""}`}
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>Services</span>
                  {mobileServicesOpen ? (
                    <ChevronDown size={20} strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={20} strokeWidth={1.6} aria-hidden="true" />
                  )}
                </button>
                {isServicesActive ? <span className="vhdr-mob-active-bar" /> : null}

                {mobileServicesOpen ? (
                  <div className="vhdr-mob-sublist">
                    <Link
                      href="/services"
                      className={`vhdr-mob-sublink ${
                        pathname === "/services" ? "is-active" : ""
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span>All Services Overview</span>
                      <ArrowUpRight size={15} />
                    </Link>
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className={`vhdr-mob-sublink ${
                          pathname === `/services/${service.slug}` ? "is-active" : ""
                        }`}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{service.title}</span>
                        <ChevronRight size={14} />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="vhdr-mob-row">
                <Link
                  href="/news"
                  className={`vhdr-mob-link ${isNewsActive ? "is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>News</span>
                </Link>
                {isNewsActive ? <span className="vhdr-mob-active-bar" /> : null}
              </div>

              <div className="vhdr-mob-row">
                <Link
                  href="/careers"
                  className={`vhdr-mob-link ${isCareersActive ? "is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Careers</span>
                </Link>
                {isCareersActive ? <span className="vhdr-mob-active-bar" /> : null}
              </div>

              <div className="vhdr-mob-row">
                <Link
                  href="/contact"
                  className={`vhdr-mob-link ${isContactActive ? "is-active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  <span>Contact</span>
                </Link>
                {isContactActive ? <span className="vhdr-mob-active-bar" /> : null}
              </div>
            </nav>

            <div className="vhdr-mobile-drawer__foot">
              <Link
                href="/contact"
                className="vhdr-mobile-drawer__cta"
                onClick={() => setMobileOpen(false)}
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
              </Link>

              <a
                href={`tel:${firm.contactPhone}`}
                className="vhdr-mobile-drawer__tel"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{firm.contactPhone}</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
