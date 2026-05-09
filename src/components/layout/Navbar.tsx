import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Settings, Shield, Menu, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const { totalItems } = useCart();
  const { user, isAdmin, logout, login, toggleAdminMode } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/20 border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-lg md:text-xl font-semibold tracking-tight text-amber-100 flex items-center gap-3 md:gap-4 shrink-0">
          <img 
            src="https://artifact.googleusercontent.com/airuntime/6eccf225-b461-460b-800e-6f81c96752c0/hero_chocolate.jpg" 
            className="w-8 h-8 md:w-10 md:h-10 rounded-xl object-cover ring-2 ring-amber-600/20"
            alt="Chocolate Vibes Logo"
          />
          <span className="hidden sm:inline">Chocolate <span className="text-amber-500">Vibes</span></span>
          <span className="sm:hidden text-amber-500">Vibes.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-xs uppercase tracking-widest font-medium text-stone-400 hover:text-white transition-colors">Home</Link>
          <Link to="/shop" className="text-xs uppercase tracking-widest font-medium text-stone-400 hover:text-white transition-colors">Shop</Link>
          
          <button 
            onClick={toggleAdminMode}
            className={cn(
              "px-4 py-1.5 border rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 transition-all",
              isAdmin 
                ? "bg-amber-600/20 border-amber-600/50 text-amber-500 shadow-lg shadow-amber-600/10" 
                : "bg-white/5 border-white/10 text-stone-500 hover:text-stone-300"
            )}
          >
            <Shield className="w-3 h-3" />
            {isAdmin ? "Admin: ON" : "Admin Panel"}
          </button>

          {isAdmin && (
            <Link to="/admin" className="p-2 rounded-xl bg-amber-600 text-black shadow-lg shadow-amber-600/20 hover:scale-105 transition-transform">
              <Settings className="w-4 h-4" />
            </Link>
          )}

          <Link to="/checkout" className="relative group p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all">
            <ShoppingCart className="w-5 h-5 text-stone-300 group-hover:text-amber-400 transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-600 text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="h-4 w-px bg-white/10" />

          {user ? (
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-tighter font-bold text-stone-300">{user.displayName?.split(' ')[0]}</span>
                <button 
                  onClick={logout} 
                  className="text-[9px] text-stone-500 hover:text-amber-500 transition-colors uppercase tracking-widest font-black"
                >
                  Logout
                </button>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                <User className="w-4 h-4 text-stone-400" />
              </div>
            </div>
          ) : (
            <button 
              onClick={login}
              className="text-xs font-bold bg-amber-600 hover:bg-amber-500 text-black px-6 py-2 rounded-full transition-all shadow-lg shadow-amber-600/20 active:scale-95"
            >
              SIGN IN
            </button>
          )}
        </div>

        {/* Mobile Header Icons */}
        <div className="flex lg:hidden items-center gap-3">
          <Link to="/checkout" className="relative p-2 text-stone-300">
            <ShoppingCart className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute top-1 right-1 bg-amber-600 text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-stone-300"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-white/10 bg-stone-950 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <Link 
                  to="/" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-serif font-bold text-white hover:text-amber-500"
                >
                  Home
                </Link>
                <Link 
                  to="/shop" 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-serif font-bold text-white hover:text-amber-500"
                >
                  Shop
                </Link>
              </div>

              <div className="h-px bg-white/5" />

              <div className="flex flex-col gap-4">
                <button 
                  onClick={() => {
                    toggleAdminMode();
                    setIsMenuOpen(false);
                  }}
                  className={cn(
                    "w-full px-6 py-3 border rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all",
                    isAdmin 
                      ? "bg-amber-600 text-black border-amber-600" 
                      : "bg-white/5 border-white/10 text-stone-400"
                  )}
                >
                  <Shield className="w-4 h-4" />
                  Admin Panel: {isAdmin ? "ON" : "OFF"}
                </button>

                {isAdmin && (
                  <Link 
                    to="/admin" 
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full px-6 py-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-black uppercase tracking-widest text-center"
                  >
                    Admin Dashboard
                  </Link>
                )}
              </div>

              <div className="h-px bg-white/5" />

              {user ? (
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-3xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{user.displayName}</p>
                      <button onClick={logout} className="text-[10px] text-stone-500 font-black uppercase">Logout</button>
                    </div>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => {
                    login();
                    setIsMenuOpen(false);
                  }}
                  className="w-full bg-amber-600 text-black py-4 rounded-full font-black uppercase tracking-widest text-xs"
                >
                  Sign In
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
