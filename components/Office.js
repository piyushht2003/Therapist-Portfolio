import React from 'react'

const Office = () => {
  return (
    <section className="bg-white py-20">
  <div className="max-w-6xl mx-auto px-6">

    {/* Section Header */}
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-4xl text-primary">
        A Calm Space for Healing
      </h2>
      <p className="mt-6 text-lg text-dark">
        Located in 123th Street 45 W, Santa Monica, CA 90401, our office is designed to feel safe,
        welcoming, and private. Whether you are attending sessions in person
        or virtually, the environment is intentionally created to support
        comfort, reflection, and meaningful growth.
      </p>
    </div>

    {/* Images */}
    <div className="grid md:grid-cols-3 gap-8 mt-14">

      <img
        src="https://i.pinimg.com/1200x/4c/17/9a/4c179a609153dea1ffbeb9329c8b84f1.jpg"
        alt="Therapy office seating area"
        className="rounded-xl shadow-md object-cover object-bottom w-full h-64"
      />

      <img
        src="https://i.pinimg.com/1200x/fc/8b/16/fc8b1660f5f73e2b9a830a75db3410b6.jpg"
        alt="Private counseling space"
        className="rounded-xl shadow-md object-cover w-full h-64"
      />

      <img
        src="https://i.pinimg.com/1200x/50/3f/71/503f719a98e71aec1ad65d738a0d2214.jpg"
        alt="Warm and welcoming therapy environment"
        className="rounded-xl shadow-md object-cover w-full h-64"
      />
    </div>

    {/* Supporting Details */}
    <div className="mt-14 text-center max-w-2xl mx-auto">
      <p className="text-dark">
        In-person sessions are available for clients in the
        <span className="text-primary font-medium"> Santa Monica </span>
        area. Virtual sessions are also offered for those who prefer the
        flexibility and comfort of connecting from home.
      </p>

      <p className="mt-4 text-dark">
        Every session is conducted with the highest respect for privacy,
        safety, and emotional care.
      </p>
    </div>

  </div>
</section>

  )
}

export default Office
