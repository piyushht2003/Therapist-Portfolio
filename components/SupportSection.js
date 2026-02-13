export default function SupportSection() {
  return (
    <section className="grid md:grid-cols-2">

      <img
        src="https://i.pinimg.com/1200x/fe/8d/ec/fe8decb26e2915754ef8f0ad650585a9.jpg"
        className="w-full h-full object-cover"
      />

      <div className="bg-white p-16 flex items-center">
        <div>
          <h2 className="text-4xl font-heading text-primary">
            You Don’t Have to Do This Alone
          </h2>

          <ul className="mt-6 space-y-3 text-dark/80 text-lg">
            <li>• Constant worry or overthinking</li>
            <li>• Feeling emotionally drained</li>
            <li>• Trauma impacting relationships</li>
            <li>• High internal pressure</li>
          </ul>

          <button className="mt-8 text-primary cursor-pointer underline">
            Work With Me →
          </button>
        </div>
      </div>
    </section>
  );
}
