
import { useState } from "react";
import ParticleUniverse from "./ParticleUniverse";


const formations = [
  { id: "website", label: "Website Development" },
  { id: "mobile", label: "Mobile Applications" },
  { id: "iot", label: "Embedded Systems & IoT" },
  { id: "network", label: "Networking & Infrastructure" },
  { id: "custom", label: "Custom Solutions" },
];


export default function ParticleTest() {
  const [formation, setFormation] = useState("network");

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0B0B0D]">

      <ParticleUniverse formation={formation} />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-5 pointer-events-none">

        <p className="mb-5 text-sm tracking-[0.4em] text-[#EB5C29]">
          STACKENZO TECHNOLOGIES
        </p>

        <h1 className="text-center text-5xl font-bold text-white md:text-7xl">
          Beyond
          <span className="block text-[#EB5C29]">
            Imagination.
          </span>
        </h1>

        <p className="mt-5 text-center text-gray-400">
          Select a formation to explore the particle system.
        </p>

        <div className="pointer-events-auto mt-10 flex flex-wrap justify-center gap-3">
          {formations.map((item) => (
            <button
              key={item.id}
              onClick={() => setFormation(item.id)}
              className={`rounded-full border px-5 py-3 text-sm transition-all duration-300 ${
                formation === item.id
                  ? "border-[#EB5C29] bg-[#EB5C29] text-white"
                  : "border-white/20 text-gray-300 hover:border-[#EB5C29] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
