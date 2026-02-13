"use client";

import { useState } from "react";

export default function Background() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Education",
      content:
        "Doctor of Psychology (PsyD) in Clinical Psychology. Advanced training in evidence-based therapy approaches including CBT and trauma-focused interventions.",
    },
    {
      title: "Licensure",
      content:
        "Licensed Clinical Psychologist in the state of California. Providing in-person therapy in Santa Monica and secure telehealth across California.",
    },
    {
      title: "Certifications",
      content:
        "Trained in EMDR therapy and mindfulness-based approaches. Ongoing professional development in trauma-informed and body-oriented techniques.",
    },
  ];

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-secondary py-24">
      <div className="max-w-4xl mx-auto px-6">

        {/* Section Heading */}
        <h2 className="text-4xl font-heading text-primary text-center">
          My Professional Background
        </h2>

        {/* Divider Line */}
        <div className="mt-6 mb-12 h-[2px] bg-primary/40 w-full"></div>

        {/* Accordion List */}
        <div className="space-y-6">
          {items.map((item, index) => (
            <div key={index} className="border-b text-lg border-primary/20 pb-4">

              <button
                onClick={() => toggleItem(index)}
                className="flex justify-between items-center w-full text-left"
              >
                <span className="text-primary font-medium">
                  {item.title}
                </span>

                <span className="text-primary text-xl">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <p className="mt-4 text-dark/80 text-sm leading-relaxed">
                  {item.content}
                </p>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
