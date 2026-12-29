"use client";

import React from "react";

const services = [
  {
    number: "01",
    title: "3D Architectural Exterior Visualization",
    description:
      "Photorealistic residential and commercial exteriors modeled in Blender with procedural materials, realistic lighting, and multi-angle 360° camera studies.",
    tags: ["Blender", "Cycles", "HDRI Lighting", "Exterior Design"],
  },
  {
    number: "02",
    title: "2D CAD Drafting & Floor Plans",
    description:
      "Clean, accurate AutoCAD 2D elevations, site layouts, and plot plans prepared directly for construction workflows or 3D visualization handoff.",
    tags: ["AutoCAD", "Elevations", "Floor Plans", "Technical Drafting"],
  },
  {
    number: "03",
    title: "Graphic Design & Visual Branding",
    description:
      "Minimalist, high-contrast posters, social media visuals, and brand identity systems crafted with precision typography and strong visual hierarchy.",
    tags: ["Photoshop", "Illustrator", "Brand Identity", "Posters"],
  },
  {
    number: "04",
    title: "3D Modeling & Workflow Tutorials",
    description:
      "Step-by-step Blender breakdowns covering residential exteriors, procedural gates, Geometry Nodes, and architectural lighting pipelines.",
    tags: ["Geometry Nodes", "Procedural Shaders", "Tutorials"],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative w-full bg-[#0a0a0a] py-24 px-6 md:px-12 lg:px-20 border-t border-zinc-900"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500 mb-3">
            What We Do
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white uppercase">
            Services
          </h2>
          <p className="mt-4 max-w-2xl text-zinc-400 text-sm md:text-base leading-relaxed">
            Precision-crafted architectural visuals and minimalist graphic
            design built for clarity, realism, and lasting impact.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="group relative p-8 rounded-2xl bg-zinc-950/60 border border-zinc-800/80 hover:border-zinc-600 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-xs font-mono tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  {service.number}
                </span>
                <span className="h-2 w-2 rounded-full bg-zinc-700 group-hover:bg-white transition-colors" />
              </div>

              <h3 className="text-xl md:text-2xl font-medium text-white mb-3 tracking-tight">
                {service.title}
              </h3>

              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-[11px] uppercase tracking-wider text-zinc-300 bg-zinc-900 border border-zinc-800 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}