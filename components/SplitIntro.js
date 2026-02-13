export default function SplitIntro() {
  return (
    <section className="bg-secondary">
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">

        <div>
          <h2 className="text-4xl font-heading text-primary">
            Live with More Ease and Clarity
          </h2>

          <p className="mt-6 text-lg text-dark/80">
            You may look capable and composed on the outside,
            while internally feeling tense, exhausted, or stuck in overthinking.
          </p>

          <p className="mt-4 text-lg text-dark/80">
            Therapy offers space to understand what’s happening —
            emotionally and physically — and build lasting stability.
          </p>
        </div>

        <img
          src="https://i.pinimg.com/736x/b1/47/d0/b147d0d6ba5bfcc22cd86f354f0cf1d0.jpg"
          alt="Calm desk scene"
          className="w-full rounded-lg object-cover"
        />

      </div>
    </section>
  );
}
