"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (footerRef.current) {
      gsap.fromTo(
        footerRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      )
    }
  }, [])

  return (
    <footer ref={footerRef} className="bg-[#1C1C1C] border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 flex items-center justify-center">
                <img src="/bbft-logo.png" alt="BBFT Logo" className="w-14 h-14 object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold">BABYBFT</h3>
                <p className="text-xs text-muted-foreground">Spin & Win</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm text-pretty">
              The first Web3 spin-to-win game on the blockchain. Fair, transparent, and rewarding.
            </p>
          </div>

          {/* Contract */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contract Address</h4>
            <div className="bg-card border border-border rounded-lg p-3">
              <p className="text-xs font-mono text-muted-foreground break-all">
                0x4b87f578d6fabf381f43bd2197fbb2a877da6ef8
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Community</h4>
            <div className="flex gap-4">
              <a
                href="https://twitter.com/babybft"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-[#E67A1F] transition"
                aria-label="Twitter"
              >
                <span className="text-xl">𝕏</span>
              </a>
              <a
                href="https://discord.gg/babybft"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-[#E67A1F] transition"
                aria-label="Discord"
              >
                <span className="text-xl">💬</span>
              </a>
              <a
                href="https://github.com/babybft"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-[#E67A1F] transition"
                aria-label="GitHub"
              >
                <span className="text-xl">⚡</span>
              </a>
              <a
                href="https://t.me/babybft"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center hover:border-[#E67A1F] transition"
                aria-label="Telegram"
              >
                <span className="text-xl">✈️</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 BABYBFT. All rights reserved. Play responsibly.</p>
        </div>
      </div>
    </footer>
  )
}
