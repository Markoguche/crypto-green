"use client"

import { useEffect } from "react"
import AOS from "aos"
import "aos/dist/aos.css"

export default function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true })
  }, [])

  return (
    <main className="bg-gradient-to-r from-green-50 to-emerald-100">
      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1
            className="text-4xl md:text-6xl font-bold text-green-700 mb-6"
            data-aos="fade-up"
          >
            Welcome to EcoChain 🌱
          </h1>
          <p
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            EcoChain is a green cryptocurrency initiative designed to support
            sustainability projects while reducing carbon footprint. Together,
            we’re building a transparent, eco-friendly future powered by
            blockchain.
          </p>
          <a
            href="#"
            className="inline-block px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg text-lg font-medium hover:from-green-600 hover:to-emerald-700 transition duration-300 shadow-lg"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            Join the Movement
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
            data-aos="fade-up"
          >
            Why Choose EcoChain?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "🌍 Eco-Friendly",
                desc: "Our blockchain runs on 100% renewable energy, ensuring minimal environmental impact while securing transactions.",
              },
              {
                title: "🔒 Transparent",
                desc: "Every transaction and environmental donation is verifiable on-chain, giving you full confidence in your impact.",
              },
              {
                title: "💰 Rewarding",
                desc: "Stake tokens, earn rewards, and support reforestation, clean energy, and global sustainability projects.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow hover:shadow-lg transition"
                data-aos="fade-up"
                data-aos-delay={i * 200}
              >
                <h3 className="text-xl font-semibold text-green-700 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { number: "1.5M+", label: "Trees Planted" },
            { number: "75K+", label: "Community Members" },
            { number: "300+", label: "Projects Funded" },
          ].map((stat, i) => (
            <div key={i} data-aos="zoom-in" data-aos-delay={i * 200}>
              <p className="text-4xl font-bold">{stat.number}</p>
              <p className="mt-2 text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
            data-aos="fade-up"
          >
            Our Mission
          </h2>
          <p
            className="text-lg text-gray-700 leading-relaxed"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            At EcoChain, we believe in merging blockchain innovation with
            environmental action. Our mission is to drive global sustainability
            by funding verified eco-projects, from large-scale reforestation
            initiatives to renewable energy adoption. Each transaction you make
            contributes directly to measurable environmental change.
          </p>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2
            className="text-3xl font-bold text-center text-gray-900 mb-12"
            data-aos="fade-up"
          >
            What People Are Saying
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Amara Johnson",
                text: "EcoChain is the future of green crypto. Knowing my investments are funding sustainability projects is game-changing.",
              },
              {
                name: "David Smith",
                text: "I’ve been staking EcoChain tokens for months, and not only am I earning, but I’m also helping the planet.",
              },
              {
                name: "Lina Rodriguez",
                text: "Finally, a crypto project that’s transparent, rewarding, and actually doing good for the environment!",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="p-6 bg-white rounded-xl shadow hover:shadow-md transition"
                data-aos="fade-up"
                data-aos-delay={i * 200}
              >
                <p className="text-gray-600 italic mb-4">“{t.text}”</p>
                <p className="font-semibold text-green-700">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl font-bold mb-6"
            data-aos="zoom-in"
          >
            Be Part of the Change 🌍
          </h2>
          <p
            className="text-lg mb-8 text-green-100"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            Join EcoChain today and become part of a movement where crypto isn’t
            just profitable—it’s purposeful.
          </p>
          <a
            href="#"
            className="px-8 py-4 bg-white text-green-700 font-bold rounded-lg shadow-lg hover:bg-gray-100 transition duration-300"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            Get Started Now
          </a>
        </div>
      </section>
    </main>
  )
}
