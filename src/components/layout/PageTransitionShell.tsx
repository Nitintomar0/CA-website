"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { Header } from "./Header";
import { NavbarMountedContext } from "./NavbarContext";
import "./Transition.css";

export function PageTransitionShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin");

  const stageRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const washRef = useRef<HTMLDivElement>(null);
  const prevPathRef = useRef<string>(pathname);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearSafetyTimer = () => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  // Non-blocking micro navigation anticipation on same-origin internal link clicks
  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href") || "";
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("mailto:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }

      let resolved: URL;
      try {
        resolved = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (resolved.origin !== window.location.origin) return;
      if (resolved.pathname === pathname) return;
      if (resolved.pathname.startsWith("/admin")) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      const beam = beamRef.current;
      const stage = stageRef.current;

      if (beam) {
        gsap.killTweensOf(beam);
        gsap.fromTo(
          beam,
          { scaleX: 0, opacity: 1 },
          { scaleX: 0.45, opacity: 1, duration: 0.25, ease: "power2.out" }
        );
      }

      if (stage) {
        gsap.killTweensOf(stage);
        gsap.to(stage, {
          opacity: 0.88,
          y: -8,
          duration: 0.16,
          ease: "power2.out",
        });
      }

      // Fail-safe recovery in case navigation aborts or external redirect happens
      clearSafetyTimer();
      safetyTimerRef.current = setTimeout(() => {
        if (stageRef.current) {
          gsap.to(stageRef.current, {
            opacity: 1,
            y: 0,
            duration: 0.25,
            clearProps: "transform,opacity",
          });
        }
        if (beamRef.current) {
          gsap.to(beamRef.current, { opacity: 0, scaleX: 0, duration: 0.2 });
        }
      }, 2800);
    };

    document.addEventListener("click", handleDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleDocumentClick, {
        capture: true,
      });
      clearSafetyTimer();
    };
  }, [pathname]);

  // Smooth cinematic route-commit transition (handles links AND browser back/forward)
  useLayoutEffect(() => {
    clearSafetyTimer();

    const prevPath = prevPathRef.current;
    prevPathRef.current = pathname;

    // Never hijack or animate initial SSR hydration paint or Admin CMS UI
    if (prevPath === pathname || isAdminRoute) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const stage = stageRef.current;
    const beam = beamRef.current;
    const wash = washRef.current;

    if (!stage) return;

    if (reduced) {
      gsap.set(stage, { clearProps: "transform,opacity" });
      if (beam) gsap.set(beam, { opacity: 0, scaleX: 0 });
      if (wash) gsap.set(wash, { opacity: 0 });
      requestAnimationFrame(() => ScrollTrigger.refresh(true));
      return;
    }

    const ctx = gsap.context(() => {
      if (beam) {
        gsap.killTweensOf(beam);
        gsap.to(beam, {
          scaleX: 1,
          duration: 0.36,
          ease: "power2.out",
          onComplete: () => {
            gsap.to(beam, {
              opacity: 0,
              duration: 0.24,
              ease: "power1.out",
              onComplete: () => {
                gsap.set(beam, { scaleX: 0 });
              },
            });
          },
        });
      }

      if (wash) {
        gsap.killTweensOf(wash);
        gsap.fromTo(
          wash,
          { opacity: 0.55 },
          { opacity: 0, duration: 0.56, ease: "power2.out" }
        );
      }

      gsap.killTweensOf(stage);
      gsap.fromTo(
        stage,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onComplete: () => {
            gsap.set(stage, { clearProps: "transform,opacity" });
            ScrollTrigger.refresh(true);
          },
        }
      );
    });

    return () => {
      ctx.revert();
    };
  }, [pathname, isAdminRoute]);

  return (
    <NavbarMountedContext.Provider value={!isAdminRoute}>
      {!isAdminRoute ? <Header isRoot /> : null}
      <div ref={beamRef} className="vtrn-beam" aria-hidden="true" />
      <div ref={washRef} className="vtrn-wash" aria-hidden="true" />
      <div ref={stageRef} className="vtrn-stage">
        {children}
      </div>
    </NavbarMountedContext.Provider>
  );
}
