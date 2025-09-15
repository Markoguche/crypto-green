import React from "react";

export default function Tokenomics() {
  const stats = [
    { label: "Total Supply", value: "1,000,000,000 ECO" },
    { label: "Circulating Supply", value: "450,000,000 ECO" },
    { label: "Staking Rewards", value: "30% of Supply" },
    { label: "Community Treasury", value: "20% of Supply" },
    { label: "Team & Advisors", value: "10% of Supply (Vested)" },
    { label: "Ecosystem Growth", value: "15% of Supply" },
    { label: "Strategic Partnerships", value: "15% of Supply" },
    { label: "Public Sale", value: "10% of Supply" },
  ];

  const utilities = [
    "Earn staking rewards by helping secure the network.",
    "Use ECO tokens to vote on sustainability project funding.",
    "Access premium features within EcoChain’s dApps.",
    "Support carbon offset programs directly via token burn.",
    "Provide liquidity and participate in yield farming.",
  ];

  const roadmap = [
    {
      phase: "Q1 2025",
      detail: "Launch of ECO Token with initial liquidity pools.",
    },
    {
      phase: "Q2 2025",
      detail: "Staking platform and community treasury governance live.",
    },
    {
      phase: "Q3 2025",
      detail: "Integration with carbon credit marketplaces.",
    },
    {
      phase: "Q4 2025",
      detail: "Expansion into global renewable energy partnerships.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-green-700 mb-6"
            data-aos="fade-up"
          >
            Tokenomics 🌍
          </h2>
          <p
            className="text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            The ECO token lies at the heart of our ecosystem, designed for
            transparency, fairness, and long-term growth. Our distribution model
            rewards early adopters, incentivizes participation, and funds
            sustainability projects worldwide.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((s, idx) => (
            <div
              key={s.label}
              className="bg-green-50 p-6 rounded-lg shadow-md"
              data-aos="fade-up"
              data-aos-delay={idx * 120}
            >
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                {s.value}
              </h3>
              <p className="text-gray-600">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Utility Section */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-green-700 text-center mb-8"
            data-aos="fade-up"
          >
            Utility & Use Cases
          </h3>
          <ul className="space-y-4 max-w-3xl mx-auto">
            {utilities.map((u, i) => (
              <li
                key={i}
                className="flex items-start space-x-3"
                data-aos="fade-up"
                data-aos-delay={i * 150}
              >
                <span className="text-green-600 text-lg">✔</span>
                <p className="text-gray-700">{u}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Roadmap */}
        <div>
          <h3
            className="text-2xl font-bold text-green-700 text-center mb-8"
            data-aos="fade-up"
          >
            Roadmap Highlights
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {roadmap.map((r, i) => (
              <div
                key={i}
                className="bg-emerald-50 p-6 rounded-lg shadow-md"
                data-aos="fade-up"
                data-aos-delay={i * 200}
              >
                <h4 className="text-lg font-semibold text-green-700 mb-2">
                  {r.phase}
                </h4>
                <p className="text-gray-600">{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
