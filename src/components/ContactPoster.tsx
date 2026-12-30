"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProfileData } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

export function ContactPoster({ profile }: { profile: ProfileData }) {
  const secRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [copied, setCopied] = useState(false);
  const [planeCount, setPlaneCount] = useState(0);

  const emailAddress = profile.links.email.replace(/^mailto:/i, "");

  useEffect(() => {
    const sec = secRef.current;
    const title = titleRef.current;
    if (!sec || !title) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const slices = title.querySelectorAll<HTMLElement>(".sl");
    const ctx = gsap.context(() => {
      slices.forEach((s, i) => {
        gsap.fromTo(
          s,
          { x: (i % 2 ? 1 : -1) * (160 + i * 24) },
          {
            x: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "top 80%",
              scrub: true,
            },
          }
        );
      });
    }, sec);
    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const throwPlane = (e: React.MouseEvent<HTMLButtonElement>) => {
    const sec = secRef.current;
    if (!sec) return;
    setPlaneCount((c) => c + 1);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sr = sec.getBoundingClientRect();
    const br = e.currentTarget.getBoundingClientRect();
    const flyer = document.createElement("div");
    flyer.className = "paper-plane-flyer";
    flyer.setAttribute("aria-hidden", "true");
    flyer.innerHTML = `<svg viewBox="0 0 64 40" width="58" height="36"><path d="M2 20 62 3 36 37 28 24Z" fill="#FFFDF6" stroke="#22211F" stroke-width="2.5" stroke-linejoin="round"/><path d="M62 3 28 24 26 34 36 37" fill="#F4D36C" stroke="#22211F" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
    flyer.style.left = `${br.left - sr.left}px`;
    flyer.style.top = `${br.top - sr.top - 24}px`;
    sec.appendChild(flyer);

    flyer.animate(
      [
        { transform: "translate(0, 0) rotate(-10deg) scale(0.7)", opacity: 0 },
        { transform: "translate(-90px, -70px) rotate(-25deg) scale(1)", opacity: 1, offset: 0.2 },
        { transform: `translate(${-sr.width * 0.35}px, -210px) rotate(-18deg) scale(1)`, opacity: 1, offset: 0.6 },
        { transform: `translate(${sr.width * 0.3}px, -360px) rotate(12deg) scale(0.85)`, opacity: 0 },
      ],
      { duration: 1900, easing: "cubic-bezier(0.35, 0, 0.25, 1)" }
    ).onfinish = () => flyer.remove();
  };

  const slices = Array.from({ length: 8 }, (_, i) => i);

  return (
    <section id="contact" ref={secRef} className="contact-sec">
      <div className="cgrid">
        <div>
          <h2 ref={titleRef} className="sayhi-big" aria-label="Say hi.">
            <span className="gl" data-t="Say hi.">
              Say hi.
              {slices.map((i) => (
                <span
                  key={i}
                  className="sl"
                  aria-hidden="true"
                  data-t="Say hi."
                  style={{
                    clipPath: `inset(${(i * 100) / 8}% -2% ${100 - ((i + 1) * 100) / 8}% -2%)`,
                  }}
                />
              ))}
            </span>
          </h2>
          <p className="contact-lead">
            Always happy to talk about <em>local AI</em>, <em>Debian setups</em>,
            hardware experiments, or building something useful from scratch.
          </p>
        </div>

        <div className="postcard">
          <div className="postcard-stamp" aria-hidden="true">
            VIZAG
            <br />
            NIAT
            <br />
            NSRIT
          </div>
          <h3>Postcard to Charan</h3>

          <div className="postcard-row">
            <span>GitHub</span>
            <a
              className="postcard-action"
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer me"
              data-cur="open"
            >
              @{profile.username} ↗
            </a>
          </div>

          <div className="postcard-row">
            <span>LinkedIn</span>
            <a
              className="postcard-action"
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              data-cur="open"
            >
              s-gnan-charan ↗
            </a>
          </div>

          <div className="postcard-row">
            <span>Email</span>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <a className="postcard-action" href={profile.links.email} data-cur="open">
                {emailAddress} ↗
              </a>
              <button type="button" className="postcard-action" onClick={handleCopyEmail}>
                {copied ? "Copied!" : "Copy email"}
              </button>
            </div>
          </div>

          <div className="postcard-row">
            <span>Paper plane</span>
            <button type="button" className="postcard-action" onClick={throwPlane}>
              {planeCount > 0 ? `Throw another (${planeCount})` : "Throw one"}
            </button>
          </div>
        </div>
      </div>

      <footer className="site-footer">
        <span>© 2026 {profile.name} · {profile.location}</span>
        <a href="#top">Back to the board ↑</a>
      </footer>
    </section>
  );
}
