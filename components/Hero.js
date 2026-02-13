export default function Hero() {
  return (
    <section className="bg-secondary">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

        {/* Arched Image */}
        <div className="flex justify-center md:justify-start">
          <div className="w-[320px] h-[420px] overflow-hidden rounded-t-full rounded-b-3xl">
            <img
              src="https://i.pinimg.com/1200x/47/41/11/47411154653c6b8565a955155bc43f7c.jpg"
              alt="Therapy office Santa Monica"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text */}
        <div>
          <h1 className="text-4xl md:text-5xl font-heading text-primary leading-tight">
            Feel More Grounded, Calm, and Supported
          </h1>

          <p className="mt-6 text-lg text-dark/80 max-w-md">
            Anxiety, trauma, and burnout therapy in Santa Monica, CA —
            for high-achieving adults ready to slow down and reconnect.
          </p>

          <button className="mt-8 border border-primary  px-6 py-3 cursor-pointer text-primary hover:bg-primary hover:text-white transition">
            Schedule a Consultation →
          </button>
        </div>

      </div>
    </section>
  );
}
