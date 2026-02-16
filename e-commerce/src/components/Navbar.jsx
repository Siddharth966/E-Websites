import { Link } from "react-router-dom";
import { useState } from "react";
import { ShoppingCart, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          ShopLogo
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">Home</Link>
          <Link to="/shop" className="hover:text-blue-600 transition">Shop</Link>
          <Link to="/about" className="hover:text-blue-600 transition">About</Link>
          <Link to="/cart" className="flex items-center gap-2 hover:text-blue-600 transition">
            <ShoppingCart size={20} />
            Cart
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white px-6 pb-4 space-y-4 font-medium shadow">
          <Link to="/" onClick={() => setOpen(false)} className="block hover:text-blue-600">Home</Link>
          <Link to="/shop" onClick={() => setOpen(false)} className="block hover:text-blue-600">Shop</Link>
          <Link to="/about" onClick={() => setOpen(false)} className="block hover:text-blue-600">About</Link>
          <Link to="/cart" onClick={() => setOpen(false)} className="block hover:text-blue-600">
            Cart
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
