export default function Navbar() {
  return (
    <header className="bg-secondary">
      <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-3xl font-heading text-primary">
          Dr. Maya Reynolds
        </div>

        <nav className="space-x-6 text-xl text-primary">
          <a href="#" className="hover:underline">Blog</a>
          <a href="#" className="hover:underline">Connect</a>
        </nav>
      </div>
    </header>
  );
}
