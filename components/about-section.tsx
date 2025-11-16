"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const FEATURES = [
  {
    icon: "🔗",
    title: "Decentralized",
    description: "Built on blockchain technology for transparency and fairness",
  },
  {
    icon: "🎁",
    title: "Real Rewards",
    description: "Win BBFT tokens with every spin - real value, real rewards",
  },
  {
    icon: "🔒",
    title: "Secure",
    description: "Smart contract-based gameplay ensures security and trust",
  },
  {
    icon: "⚖️",
    title: "Provably Fair",
    description: "Transparent odds and verifiable randomness on-chain",
  },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.children

      Array.from(cards).forEach((card, idx) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 50,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            delay: idx * 0.2,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        )
      })
    }
  }, [])

  return (
    <section ref={sectionRef} className="py-20 px-4 bg-gradient-to-b from-[#0F0F0F] to-[#1C1C1C]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-balance bg-gradient-to-r from-[#E67A1F] to-[#F5C542] bg-clip-text text-transparent">
          Why Choose BABYBFT?
        </h2>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-xl p-6 hover:border-[#E67A1F] transition-all hover:shadow-lg hover:shadow-[#E67A1F]/20"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-balance">{feature.title}</h3>
              <p className="text-muted-foreground text-pretty">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* How to Play */}
        <div className="mt-20 bg-card border border-border rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold mb-8 text-center text-balance">How to Play</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E67A1F] to-[#F5C542] rounded-full flex items-center justify-center text-2xl font-bold text-[#0F0F0F] mx-auto mb-4">
                1
              </div>
              <h4 className="text-xl font-semibold mb-2">Connect Wallet</h4>
              <p className="text-muted-foreground text-pretty">Link your Web3 wallet to get started</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E67A1F] to-[#F5C542] rounded-full flex items-center justify-center text-2xl font-bold text-[#0F0F0F] mx-auto mb-4">
                2
              </div>
              <h4 className="text-xl font-semibold mb-2">Get BBFT Tokens</h4>
              <p className="text-muted-foreground text-pretty">Purchase BBFT tokens to spin the wheel</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[#E67A1F] to-[#F5C542] rounded-full flex items-center justify-center text-2xl font-bold text-[#0F0F0F] mx-auto mb-4">
                3
              </div>
              <h4 className="text-xl font-semibold mb-2">Spin & Win</h4>
              <p className="text-muted-foreground text-pretty">Spin the wheel and win instant rewards</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
