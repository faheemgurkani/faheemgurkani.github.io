"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import { WindowControls } from "@/components/window-controls";
import { profileData, socialLinks, CV_DOWNLOAD } from "@/lib/portfolio-data";
import { SocialIcon } from "@/components/social-icons";

interface ProfileSidebarProps {
  data?: typeof profileData;
}

type PerformanceMemory = Performance & {
  memory?: {
    usedJSHeapSize: number;
    jsHeapSizeLimit: number;
  };
};

function formatClock(now: Date) {
  return [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((value) => value.toString().padStart(2, "0"))
    .join(":");
}

function formatUptime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [hours, minutes, seconds]
    .map((value) => value.toString().padStart(2, "0"))
    .join(":");
}

function readMemPercent() {
  const memory = (performance as PerformanceMemory).memory;
  if (!memory?.jsHeapSizeLimit) return null;
  return Math.round((memory.usedJSHeapSize / memory.jsHeapSizeLimit) * 100);
}

async function measureLatency() {
  const start = performance.now();
  try {
    await fetch(`${window.location.origin}${window.location.pathname || "/"}`, {
      method: "HEAD",
      cache: "no-store",
    });
    return Math.max(1, Math.round(performance.now() - start));
  } catch {
    return null;
  }
}

const PANEL_GAP_PX = 16;
/** Matches the 0.42s grid-template-rows transition on .sidebar-dropdown-panel. */
const PANEL_ANIMATION_MS = 420;

/** On desktop the sticky sidebar scrolls itself; on smaller screens the page scrolls. */
function getScroller(el: HTMLElement): HTMLElement | null {
  const sidebar = el.closest<HTMLElement>(".profile-sidebar");
  return sidebar && getComputedStyle(sidebar).position === "sticky"
    ? sidebar
    : null;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ProfileSidebar({ data = profileData }: ProfileSidebarProps) {
  const [socialOpen, setSocialOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const panelInnerRef = useRef<HTMLDivElement>(null);
  /** Where we scrolled from on open, and where we scrolled to (for restoring on close). */
  const autoScrollRef = useRef<{
    container: HTMLElement | null;
    from: number;
    to: number;
  } | null>(null);
  const bootTimeRef = useRef<number | null>(null);
  const [clk, setClk] = useState("00:00:00");
  const [uptime, setUptime] = useState("00:00:00");
  const [cpu, setCpu] = useState(12);
  const [mem, setMem] = useState<number | null>(null);
  const [lat, setLat] = useState<number | null>(null);

  useEffect(() => {
    bootTimeRef.current = performance.timeOrigin;

    let cancelled = false;
    const ping = async () => {
      const nextLat = await measureLatency();
      if (!cancelled && nextLat !== null) setLat(nextLat);
    };
    void ping();
    const pingInterval = window.setInterval(() => {
      void ping();
    }, 30000);

    const tick = () => {
      const now = new Date();
      setClk(formatClock(now));

      if (bootTimeRef.current !== null) {
        setUptime(formatUptime(Date.now() - bootTimeRef.current));
      }

      setCpu((value) => {
        const drift = Math.round((Math.random() - 0.5) * 4);
        return Math.min(24, Math.max(5, value + drift));
      });

      setMem(readMemPercent());
    };

    tick();
    const clockInterval = window.setInterval(tick, 1000);

    return () => {
      cancelled = true;
      window.clearInterval(pingInterval);
      window.clearInterval(clockInterval);
    };
  }, []);

  // Scroll alongside the expand/collapse animation so the whole menu stays in view.
  useEffect(() => {
    const dropdown = dropdownRef.current;
    const inner = panelInnerRef.current;
    if (!dropdown || !inner) return;
    const reduced = prefersReducedMotion();

    if (socialOpen) {
      let frame = 0;
      const scroller = getScroller(dropdown);
      const getTop = () => (scroller ? scroller.scrollTop : window.scrollY);
      const setTop = (top: number) =>
        scroller ? (scroller.scrollTop = top) : window.scrollTo(0, top);
      const viewBottom = () =>
        scroller ? scroller.getBoundingClientRect().bottom : window.innerHeight;

      // The panel is still collapsed: predict its open height (+ 2 x 8px padding).
      const finalBottom =
        dropdown.getBoundingClientRect().bottom + inner.scrollHeight + 16;
      const overflow = finalBottom + PANEL_GAP_PX - viewBottom();
      if (overflow <= 0) {
        autoScrollRef.current = null;
        return;
      }
      const from = getTop();
      const to = from + overflow;
      autoScrollRef.current = { container: scroller, from, to };

      if (reduced) {
        // Content grows instantly-ish; jump once it has.
        frame = window.requestAnimationFrame(() => setTop(to));
        return () => window.cancelAnimationFrame(frame);
      }

      // Follow the panel as it grows: scrolling past the current content height
      // would be clamped, so keep nudging toward the target each frame.
      const startedAt = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - startedAt) / PANEL_ANIMATION_MS);
        const eased = 1 - Math.pow(1 - t, 3);
        setTop(from + overflow * eased);
        if (t < 1 || getTop() < to - 1) {
          if (now - startedAt < PANEL_ANIMATION_MS + 300) {
            frame = window.requestAnimationFrame(step);
          }
        }
      };
      frame = window.requestAnimationFrame(step);
      return () => window.cancelAnimationFrame(frame);
    }

    const saved = autoScrollRef.current;
    autoScrollRef.current = null;
    if (!saved) return;
    const current = saved.container ? saved.container.scrollTop : window.scrollY;
    // Only restore if the visitor hasn't scrolled elsewhere in the meantime.
    if (Math.abs(current - saved.to) > 24) return;
    (saved.container ?? window).scrollTo({
      top: saved.from,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [socialOpen]);

  return (
    <aside className="profile-sidebar">
      <div className="sidebar-logo">{data.name}</div>

      <div className="window-frame sidebar-portrait">
        <div className="window-header">
          <span>PROFILE_PICTURE.PNG</span>
          <WindowControls />
        </div>
        <img
          src={data.avatar}
          alt={data.name}
          className="hero-image sidebar-image"
        />
      </div>

      <blockquote className="sidebar-quote">
        <p className="sidebar-quote-text">&ldquo;{data.quote.text}&rdquo;</p>
        <cite className="sidebar-quote-cite">&mdash; {data.quote.author}</cite>
      </blockquote>

      <div className="sidebar-divider" />

      <div className="sidebar-info-grid">
        <div className="sidebar-info-item">
          <span className="sidebar-info-label">EMAIL</span>
          <a href={`mailto:${data.email}`} className="sidebar-info-value">
            {data.email}
          </a>
        </div>
        <div className="sidebar-info-item">
          <span className="sidebar-info-label">PHONE</span>
          <a
            href={`tel:${data.phone.replace(/\s/g, "")}`}
            className="sidebar-info-value"
          >
            {data.phone}
          </a>
        </div>
        <div className="sidebar-info-item">
          <span className="sidebar-info-label">LOCATION</span>
          <span className="sidebar-info-value">{data.location}</span>
        </div>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-dropdown-grid">
        <div
          ref={dropdownRef}
          className={`sidebar-dropdown ${socialOpen ? "sidebar-dropdown-open" : ""}`}
        >
          <button
            type="button"
            className="sidebar-dropdown-trigger"
            onClick={() => {
              setSocialOpen((open) => !open);
            }}
            aria-expanded={socialOpen}
            aria-controls="sidebar-connect-panel"
          >
            <span>CONNECT</span>
            <span className="sidebar-dropdown-chevron" aria-hidden>
              ▼
            </span>
          </button>
          <div
            id="sidebar-connect-panel"
            className={`sidebar-dropdown-panel ${socialOpen ? "sidebar-dropdown-panel-open" : ""}`}
          >
            <div className="sidebar-dropdown-panel-inner" ref={panelInnerRef}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sidebar-dropdown-link sidebar-dropdown-link-inline"
                >
                  <SocialIcon label={link.label} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <a
          href={CV_DOWNLOAD.path}
          download={CV_DOWNLOAD.filename}
          className="sidebar-dropdown sidebar-dropdown-download"
        >
          <span>DOWNLOAD CV</span>
          <span className="cv-download-icon" aria-hidden>
            <Download />
          </span>
        </a>
      </div>

      <div className="system-status sidebar-status">
        <span>
          UPTIME: {uptime} | CLK: {clk}
        </span>
        <span className="sidebar-status-row">
          CPU: {cpu}%{mem !== null ? ` | MEM: ${mem}%` : ""} | LAT:{" "}
          {lat !== null ? `${lat}ms` : "—"}
        </span>
      </div>
    </aside>
  );
}
