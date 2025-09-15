import React from "react";

export default function Impact() {
  const projects = [
    {
      title: "Tree Planting Campaign",
      desc: "Over 1 million trees planted in deforested areas across Africa, Asia, and South America. Local communities are employed to maintain forests and restore biodiversity.",
      icon: "tree",
    },
    {
      title: "Clean Energy Grants",
      desc: "Providing funding and mentorship for 120+ renewable startups building affordable solar, wind, and hydro solutions. These projects help power rural schools and hospitals.",
      icon: "sun",
    },
    {
      title: "Ocean Cleanup",
      desc: "Partnering with global NGOs to remove over 500 tons of plastic waste from rivers and oceans, while promoting circular recycling initiatives in coastal communities.",
      icon: "droplet",
    },
    {
      title: "Carbon Offset Programs",
      desc: "Backed verified carbon credit initiatives to offset emissions, helping companies and individuals go carbon-neutral while supporting climate-positive action.",
      icon: "cloud",
    },
    {
      title: "Green Education",
      desc: "Sponsoring eco-education workshops in 50+ schools worldwide, inspiring young people to take climate action through innovation and technology.",
      icon: "book-open",
    },
    {
      title: "Wildlife Protection",
      desc: "Working with sanctuaries and conservation groups to protect endangered species and restore natural habitats in vulnerable ecosystems.",
      icon: "heart",
    },
  ];

  const stats = [
    { label: "Trees Planted", value: "1,000,000+" },
    { label: "Plastic Waste Removed", value: "500+ Tons" },
    { label: "Communities Reached", value: "75+" },
    { label: "Clean Energy Projects Funded", value: "120+" },
  ];

  const stories = [
    {
      title: "Solar for Schools in Kenya",
      detail:
        "EcoChain partnered with local entrepreneurs to install solar panels in rural schools, bringing clean, reliable electricity to over 10,000 students.",
    },
    {
      title: "Mangrove Restoration in Indonesia",
      detail:
        "Community-led initiatives supported by ECO tokens restored thousands of hectares of mangrove forests, protecting coastlines and boosting marine life.",
    },
  ];

  return (
    <section className="py-20 bg-green-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            className="text-3xl md:text-4xl font-bold text-green-700 mb-6"
            data-aos="fade-up"
          >
            Our Global Impact 🌍
          </h2>
          <p
            className="text-gray-600 max-w-2xl mx-auto"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            EcoChain is more than just a cryptocurrency — it’s a movement for
            real-world change. By supporting community-driven projects, we are
            actively restoring ecosystems, funding clean energy, and reducing
            global carbon emissions.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {projects.map((p, idx) => (
            <div
              key={p.title}
              className="bg-white p-6 rounded-lg shadow-lg text-center"
              data-aos="zoom-in"
              data-aos-delay={idx * 150}
            >
              <i
                data-feather={p.icon}
                className="mx-auto mb-4 text-green-600 w-12 h-12"
              ></i>
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                {p.title}
              </h3>
              <p className="text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Global Stats */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-green-700 text-center mb-8"
            data-aos="fade-up"
          >
            By the Numbers
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-lg shadow-md"
                data-aos="fade-up"
                data-aos-delay={i * 200}
              >
                <h4 className="text-2xl font-bold text-green-700 mb-2">
                  {s.value}
                </h4>
                <p className="text-gray-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Stories */}
        <div className="mb-20">
          <h3
            className="text-2xl font-bold text-green-700 text-center mb-8"
            data-aos="fade-up"
          >
            Stories of Change
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.map((story, i) => (
              <div
                key={i}
                className="bg-emerald-50 p-6 rounded-lg shadow-md"
                data-aos="fade-up"
                data-aos-delay={i * 200}
              >
                <h4 className="text-lg font-semibold text-green-700 mb-2">
                  {story.title}
                </h4>
                <p className="text-gray-600">{story.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <a
            href="#"
            className="inline-block px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-md text-lg font-medium hover:from-green-600 hover:to-emerald-700 transition duration-300"
            data-aos="fade-up"
          >
            Support a Project Today
          </a>
        </div>
      </div>
    </section>
  );
}
