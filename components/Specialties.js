export default function Specialties() {
  return (
    <section className="bg-light py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-heading text-primary">
          My Specialties
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16 text-left">

          {/* Card 1 */}
          <div className="bg-secondary p-6">
            <h3 className="text-primary text-xl font-semibold">
              Anxiety & Panic
            </h3>

            <p className="mt-4 text-dark/80 text-sm">
              Support for chronic worry, tension,
              racing thoughts, and sleep disruption.
            </p>

            <div className="mt-6 w-40 h-40 mx-auto rounded-full overflow-hidden">
              <img src="https://i.pinimg.com/736x/95/ad/9e/95ad9e7d8ffc0704c288d8109e1bb161.jpg" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-secondary p-6">
            <h3 className="text-primary text-xl font-semibold">
              Trauma & EMDR
            </h3>

            <p className="mt-4 text-dark/80 text-sm">
              Gentle, paced trauma work focused on
              safety, regulation, and healing.
            </p>

            <div className="mt-6 w-40 h-40 mx-auto rounded-full overflow-hidden">
              <img src="https://i.pinimg.com/1200x/4e/3b/86/4e3b868aee42f73cbe5e82f1d000ddeb.jpg" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-secondary p-6">
            <h3 className="text-primary text-xl font-semibold">
              Burnout & Perfectionism
            </h3>

            <p className="mt-4 text-dark/80 text-sm">
              Therapy for professionals under high pressure.
            </p>

            <div className="mt-11 w-40 h-40 mx-auto rounded-full overflow-hidden">
              <img src="https://i.pinimg.com/736x/83/1f/cc/831fccd4f989a3cd2c4db97c43ba98a3.jpg" className="w-full h-full object-cover" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
