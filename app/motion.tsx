"use client";

import { useEffect } from "react";

export function ScrollPanels() {
  useEffect(() => {
    const deck = document.querySelector(".scroll-panels");
    if (!deck || !("ResizeObserver" in window)) return;

    const panels = Array.from(deck.querySelectorAll<HTMLElement>(":scope > .scroll-panel"));
    const anchors = panels.map(panel => panel.previousElementSibling);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let positions: number[] = [];
    let coveredCount = 0;
    let frame: number | undefined;

    function updateCoveredPanels() {
      frame = undefined;
      const y = window.scrollY;
      // Keep the outgoing panel available during the slide and around rounded corners.
      const nextCount = reducedMotion.matches ? 0 : positions.reduce(
        (count, top, index) => index > 0 && top + 36 <= y ? index : count,
        0,
      );

      for (let index = Math.min(nextCount, coveredCount); index < Math.max(nextCount, coveredCount); index++) {
        panels[index].toggleAttribute("data-covered", index < nextCount);
      }
      coveredCount = nextCount;
    }

    function scheduleUpdate() {
      frame ??= requestAnimationFrame(updateCoveredPanels);
    }

    function measure() {
      const y = window.scrollY;
      positions = anchors.map(anchor => anchor ? anchor.getBoundingClientRect().top + y : Infinity);
      const heights = panels.map(panel => panel.offsetHeight);
      panels.forEach((panel, index) => {
        const value = `${heights[index]}px`;
        if (panel.style.getPropertyValue("--panel-height") !== value) {
          panel.style.setProperty("--panel-height", value);
        }
      });
      scheduleUpdate();
    }

    const observer = new ResizeObserver(measure);
    panels.forEach(panel => observer.observe(panel));
    measure();
    deck.setAttribute("data-layers", "");
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    reducedMotion.addEventListener("change", scheduleUpdate);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      reducedMotion.removeEventListener("change", scheduleUpdate);
      if (frame !== undefined) cancelAnimationFrame(frame);
      deck.removeAttribute("data-layers");
      for (const panel of panels) {
        panel.style.removeProperty("--panel-height");
        panel.removeAttribute("data-covered");
      }
    };
  }, []);

  return null;
}

export function SectionTextMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = document.querySelectorAll<HTMLElement>("[data-type-in]");
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-type-in", "visible");
        observer.unobserve(target);
      }
    }, { threshold: .15 });

    for (const target of targets) {
      target.dataset.typeIn = "pending";
      observer.observe(target);
    }
    return () => {
      observer.disconnect();
      for (const target of targets) target.setAttribute("data-type-in", "");
    };
  }, []);

  return null;
}
