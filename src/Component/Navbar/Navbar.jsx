import './navbar.css';
import { NavLink,Outlet} from 'react-router-dom';
import { useState,useEffect } from 'react';
import { useSelector } from 'react-redux';
import Footer from '../footer/Footer';
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from '../Authntication/firbase';

function BasicExample() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
    setUser(currentUser);
  });
    return () => unsubscribe();
  
  }, []);

const handleLogout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.log(error);
  }
};





  return (
    <div className="">
        <nav className="flex justify-between items-center px-4 md:px-8 w-full sticky top-0 z-50 bg-surface h-20 shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,0.6)]">

      {/* Logo */}
      <div className="text-lg md:text-xl font-semibold text-[#6366f1]">
        Silk Fashion
      </div>

      {/* Center Links */}
      <div className="hidden md:flex items-center gap-8">

       <NavLink to="/" className={({ isActive }) =>isActive
      ? "text-[#6366f1] font-semibold shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] rounded-xl px-4 py-2 transition-all duration-300"
      : "text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"}>
        Home
        </NavLink>
        <NavLink to="/products" className={({ isActive }) =>isActive
      ? "text-[#6366f1] font-semibold shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] rounded-xl px-4 py-2 transition-all duration-300"
      : "text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"}>
        Products
        </NavLink>
        <NavLink to="/about" className={({ isActive }) =>isActive
      ? "text-[#6366f1] font-semibold shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] rounded-xl px-4 py-2 transition-all duration-300"
      : "text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"}>
        About
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) =>isActive
      ? "text-[#6366f1] font-semibold shadow-[inset_4px_4px_8px_rgba(0,0,0,0.06),inset_-4px_-4px_8px_rgba(255,255,255,0.5)] rounded-xl px-4 py-2 transition-all duration-300"
      : "text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"}>
        Contact
        </NavLink>
      </div>
      {
        isMenuOpen && (
          <div className=" mobileNav absolute top-20 left-0  w-full bg-surface shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,0.6)] flex flex-col items-center gap-4 py-4 md:hidden transition-all duration-600">
            <NavLink
              className="text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className="text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"
              to="/products"
            >
              Products
            </NavLink>
            <NavLink
              className="text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"
              to="/about"
            >
              About
            </NavLink>
            <NavLink
              className="text-on-surface-variant px-4 py-2 hover:text-[#6366f1] transition-all duration-300"
              to="/contact"
            >
              Contact
            </NavLink>
          </div>
        )
        
      }
      

      
      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Mobile Menu */}
        <button className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl bg-surface shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,1)] active:scale-95 transition-all duration-300">

          <span className="material-symbols-outlined text-on-surface-variant" onClick={()=>setIsMenuOpen(!isMenuOpen)}>
            menu
          </span>

        </button>

        {/* Favorite */}
        <NavLink to="/favorite"  className={({ isActive }) =>`w-9 h-9 md:w-10 md:h-10 flex items-center justify-center relative rounded-xl transition-all duration-300
     ${
      isActive
        ? "shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,0.9)] scale-95 text-[#6366f1]"
        : "shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
      }`
      }
      >
        <span className=" hover:text-[#6366f1] material-symbols-outlined">
          favorite
          </span>
          </NavLink>

        {/* Cart */}
     <NavLink to="/cart"  className={({ isActive }) =>`w-9 h-9 md:w-10 md:h-10 flex items-center justify-center relative rounded-xl transition-all duration-300
     ${
      isActive
        ? "shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,0.9)] scale-95 text-[#6366f1]"
        : "shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
      }`
      }
      >
        <span className=" hover:text-[#6366f1] material-symbols-outlined">
          shopping_cart
          </span>
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-error text-white text-xs flex items-center justify-center">
            {cartItems.length}
          </span>
          </NavLink>
        {/* Profile */}
        {
  user ? (
    <>
      <NavLink
        to="/profile"
        className={({ isActive }) =>
          `w-9 h-9 md:w-10 md:h-10 flex items-center justify-center relative rounded-xl transition-all duration-300
          ${
            isActive
              ? "shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,0.9)] scale-95 text-[#6366f1]"
              : "shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
          }`
        }
      >
        <span className="material-symbols-outlined hover:text-[#6366f1]">
          person
        </span>
      </NavLink>

      <button
        onClick={handleLogout}
        className="px-4 py-2 rounded-xl shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <NavLink
        to="/login"
        className="px-4 py-2 rounded-xl text-[#6366f1]
        shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]"
      >
        Login
      </NavLink>

      <NavLink
        to="/register"
        className="px-4 py-2 rounded-xl bg-[#6366f1] text-white"
      >
        Register
      </NavLink>
    </>
  )
}

      </div>

    </nav>
   <main>
     <Outlet/>
   </main>
   <Footer/>
    </div>
    
  );
}

export default BasicExample;