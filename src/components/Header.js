import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-eco-cream/90 backdrop-blur-md border-b border-eco-sage/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-eco-green rounded-xl flex items-center justify-center text-white font-bold text-xl">
              E
            </div>
            <span className="font-heading font-semibold text-xl text-eco-dark">
              EcoStep
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#how" className="text-eco-dark/80 hover:text-eco-green transition">How It Works</Link>
            <Link href="#impact" className="text-eco-dark/80 hover:text-eco-green transition">Impact</Link>
            <Link href="#join" className="text-eco-dark/80 hover:text-eco-green transition">Join</Link>
            <Link href="#contact" className="text-eco-dark/80 hover:text-eco-green transition">Contact</Link>
          </nav>

          <button className="md:hidden text-eco-dark" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden py-6 border-t border-eco-sage/30">
            <nav className="flex flex-col items-center gap-6 text-eco-dark text-lg">
              <Link href="#how" onClick={() => setOpen(false)}>How It Works</Link>
              <Link href="#impact" onClick={() => setOpen(false)}>Impact</Link>
              <Link href="#join" onClick={() => setOpen(false)}>Join</Link>
              <Link href="#contact" onClick={() => setOpen(false)}>Contact</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}