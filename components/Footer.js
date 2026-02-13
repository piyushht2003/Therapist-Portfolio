export default function Footer() {
  return (
    <footer className="bg-secondary text-primary">

      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">

        {/* Left Column */}
        <div>
          <h3 className="font-heading text-2xl mb-6">
            Dr. Maya Reynolds
          </h3>

          <p className="text-md text-dark/80">
            123th Street 45 W<br />
            Santa Monica, CA 90401
          </p>

          <p className="mt-4 text-md text-dark/80">
            info@mayareynolds.com<br />
            (310) 555-1234
          </p>
        </div>

        {/* Hours */}
        <div>
          <h3 className="font-heading text-2xl mb-6">
            Hours
          </h3>

          <p className="text-md text-dark/80">
            Monday – Friday<br />
            9:00am – 5:00pm
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-heading text-2xl mb-6">
            Find
          </h3>

          <ul className="space-y-2 text-md text-dark/80">
            <li>
              <a href="#" className="hover:underline">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Connect
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Blog
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-primary/20"></div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 py-6 text-center text-xs text-dark/60">
        © {new Date().getFullYear()} Dr. Maya Reynolds, PsyD. All rights reserved.
      </div>

    </footer>
  );
}
