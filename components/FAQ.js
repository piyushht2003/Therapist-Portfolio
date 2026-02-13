"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Do you offer in-person therapy in Santa Monica?",
      answer:
        "Yes. I provide in-person therapy from my Santa Monica office located at 123th Street 45 W, Santa Monica, CA 90401. The space is quiet, private, and designed to feel calm and grounding.",
    },
    {
      question: "Do you provide telehealth sessions?",
      answer:
        "Yes. I offer secure online therapy for clients located anywhere in California. Telehealth sessions are structured, confidential, and designed to feel just as supportive as in-person sessions.",
    },
    {
      question: "What issues do you specialize in?",
      answer:
        "I specialize in anxiety, panic, trauma (including EMDR therapy), burnout, perfectionism, and high internal pressure. My work focuses on both emotional and physiological healing.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-light py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="flex justify-center md:justify-start">
          <div className="w-[300px] h-[400px] overflow-hidden rounded-t-full rounded-b-3xl shadow-lg">
            <img
              src="https://i.pinimg.com/736x/66/d1/bd/66d1bdf80431bee059d51442c9d007cd.jpg"
              alt="Calming therapy office decor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* FAQ Content */}
        <div>
          <h2 className="text-4xl font-heading text-primary mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-primary/20 pb-6"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex justify-between cursor-pointer items-center w-full text-left group"
                >
                  <span className="text-primary text-lg font-medium">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`text-primary transition-transform duration-300 ${
                      openIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index
                      ? "max-h-96 mt-4"
                      : "max-h-0"
                  }`}
                >
                  <p className="text-dark/80 text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
