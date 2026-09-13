"use client"

import { useEffect, useState } from "react"
import {
  SPOTIFY_PROFILE_URL,
  SPOTIFY_WIDGET_URL,
  STEAM_PROFILE_URL,
  STEAM_WIDGET_URL,
} from "@/lib/portfolio-data"
import { WindowControls } from "@/components/window-controls"

const SPOTIFY_REFRESH_MS = 45_000
const STEAM_REFRESH_MS = 60_000

export function LivePresencePanel() {
  const [spotifySrc, setSpotifySrc] = useState(SPOTIFY_WIDGET_URL)
  const [steamSrc, setSteamSrc] = useState(STEAM_WIDGET_URL)

  useEffect(() => {
    const tick = () => {
      setSpotifySrc(`${SPOTIFY_WIDGET_URL}&t=${Date.now()}`)
    }
    const id = window.setInterval(tick, SPOTIFY_REFRESH_MS)
    const onFocus = () => tick()
    window.addEventListener("focus", onFocus)
    return () => {
      window.clearInterval(id)
      window.removeEventListener("focus", onFocus)
    }
  }, [])

  useEffect(() => {
    const tick = () => {
      setSteamSrc(`${STEAM_WIDGET_URL}&t=${Date.now()}`)
    }
    const id = window.setInterval(tick, STEAM_REFRESH_MS)
    const onFocus = () => tick()
    window.addEventListener("focus", onFocus)
    return () => {
      window.clearInterval(id)
      window.removeEventListener("focus", onFocus)
    }
  }, [])

  return (
    <div className="window-frame signal-frame">
      <div className="window-header">
        <span>LIVE_PRESENCE.SYS</span>
        <WindowControls />
      </div>
      <div className="signal-frame-body presence-frame-body">
        <section className="presence-widget">
          <h3 className="presence-widget-title">Music</h3>
          <div className="window-frame presence-widget-frame">
            <a
              href={SPOTIFY_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="presence-widget-link"
            >
              <img
                src={spotifySrc}
                alt="Spotify now playing"
                className="presence-widget-img"
                loading="lazy"
              />
            </a>
          </div>
        </section>

        <div className="sidebar-divider presence-divider" aria-hidden />

        <section className="presence-widget">
          <h3 className="presence-widget-title">Gaming</h3>
          <div className="window-frame presence-widget-frame">
            <a
              href={STEAM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="presence-widget-link"
            >
              <img
                src={steamSrc}
                alt="Steam now playing"
                className="presence-widget-img"
                loading="lazy"
              />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}
