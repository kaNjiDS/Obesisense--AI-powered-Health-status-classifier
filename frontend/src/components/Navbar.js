import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import logo from '../assets/logo.png';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/predict', label: 'Predict' },
  { to: '/tips', label: 'Health Tips' },
  { to: '/monitor', label: 'Monitor' },
  { to: '/about', label: 'About Us' },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-teal-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-[4.25rem]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src={logo}
              alt="ObesiSense"
              className="h-11 w-11 object-contain group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col leading-tight">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight">
                <span className="text-slate-800">Obesi</span>
                <span className="bg-gradient-to-r from-teal-500 to-emerald-500 bg-clip-text text-transparent">Sense</span>
              </span>
              <span className="text-[10px] sm:text-[11px] text-slate-400 font-medium -mt-0.5 hidden sm:block">
                Smarter Insights for a Healthier You
              </span>
            </div>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-xl text-[15px] font-semibold transition-colors ${
                    isActive
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/predict"
              className="ml-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-5 py-2.5 rounded-full text-[15px] font-semibold shadow-md hover:shadow-lg hover:from-teal-600 hover:to-emerald-600 transition-all"
            >
              Start Assessment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2.5 rounded-xl text-slate-600 hover:bg-teal-50"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden pb-4 border-t border-teal-50">
            <div className="flex flex-col gap-1 pt-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-[15px] font-semibold ${
                      isActive ? 'bg-teal-50 text-teal-700' : 'text-slate-600 hover:bg-teal-50'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/predict"
                onClick={() => setOpen(false)}
                className="mt-2 text-center bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-5 py-3 rounded-full text-[15px] font-semibold"
              >
                Start Assessment
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;