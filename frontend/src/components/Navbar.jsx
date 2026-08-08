import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Briefcase, LogOut, User, Users, Building, Menu, X } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('access_token');
  const userType = localStorage.getItem('user_type');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user_type');
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#e23636] ink-border-thick marvel-shadow-white clip-panel-alt mx-2 mt-2">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center relative">
        {/* Dynamic Breakout Logo */}
        <Link to="/" className="flex items-center gap-2 group relative z-10 -ml-2 -mt-4">
          <div className="bg-[#f7bf00] p-3 ink-border-thick group-hover:-rotate-12 transition-transform marvel-shadow">
            <Briefcase className="w-10 h-10 text-[#0c0c0c]" strokeWidth={3} />
          </div>
          <span className="text-4xl md:text-5xl font-bangers text-white uppercase tracking-widest text-3d-white -ml-4 z-20 group-hover:scale-105 transition-transform">
            SkillBridge
          </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {token ? (
            <>
              <Link 
                to="/feed"
                className="flex items-center gap-2 text-2xl font-bangers tracking-wider text-white hover:text-[#f7bf00] transition-colors"
              >
                <span className="text-3d-white">NETWORK FEED</span>
              </Link>
              <Link 
                to="/connections"
                className="flex items-center gap-2 text-2xl font-bangers tracking-wider text-white hover:text-[#f7bf00] transition-colors"
              >
                <Users className="w-6 h-6 text-[#0c0c0c] bg-white rounded-full p-0.5 ink-border" />
                <span className="text-3d-white">ALLIES & RIVALS</span>
              </Link>
              <Link 
                to={userType === 'candidate' ? '/candidate/dashboard' : '/employer/dashboard'}
                className="flex items-center gap-2 text-2xl font-bangers tracking-wider text-white hover:text-[#f7bf00] transition-colors"
              >
                <User className="w-6 h-6 ink-border rounded-full bg-[#0c0c0c] text-white p-0.5" />
                <span className="text-3d-white">HQ DASHBOARD</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="font-bangers uppercase text-xl bg-[#0c0c0c] text-white px-6 py-2 ink-border marvel-shadow marvel-button transition-all"
              >
                LOGOUT (ABORT)
              </button>
            </>
          ) : (
            <div className="flex items-center gap-4 bg-[#f4f4f4] p-2 ink-border clip-panel">
              <Link to="/candidate/login" className="font-bangers text-xl tracking-wider hover:text-[#e23636] transition-colors flex items-center gap-2 px-3 py-1 text-[#0c0c0c]">
                <User className="w-5 h-5" strokeWidth={3} /> HERO (CANDIDATE)
              </Link>
              <span className="w-1 h-6 bg-[#0c0c0c] rotate-12"></span>
              <Link to="/employer/login" className="font-bangers text-xl tracking-wider hover:text-[#e23636] transition-colors flex items-center gap-2 px-3 py-1 text-[#0c0c0c]">
                <Building className="w-5 h-5" strokeWidth={3} /> LEADER (EMPLOYER)
              </Link>
              <Link to="/register" className="font-bangers uppercase text-xl bg-[#e23636] text-white px-6 py-2 ink-border marvel-shadow marvel-button transition-all -mr-6 -mt-6 z-20">
                ASSEMBLE NOW!
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden bg-[#f7bf00] ink-border p-2 marvel-shadow marvel-button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X strokeWidth={4} className="text-[#0c0c0c]" /> : <Menu strokeWidth={4} className="text-[#0c0c0c]" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#f4f4f4] ink-border-thick marvel-shadow flex flex-col p-6 gap-6 z-40 mt-4 clip-diagonal-reverse">
          <Link to="/" className="text-[#0c0c0c] hover:text-white hover:bg-[#e23636] px-3 py-1 font-bold tracking-wide uppercase transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
            Headquarters
          </Link>
          {token ? (
            <>
              <Link to="/feed" className="text-[#0c0c0c] hover:text-white hover:bg-[#e23636] px-3 py-1 font-bold tracking-wide uppercase transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Feed
              </Link>
              <Link to="/connections" className="text-[#0c0c0c] hover:text-white hover:bg-[#e23636] px-3 py-1 font-bold tracking-wide uppercase transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                Allies & Rivals
              </Link>
              <Link 
                to={userType === 'candidate' ? '/candidate/dashboard' : '/employer/dashboard'}
                className="font-bangers text-3xl ink-border bg-[#0b2242] text-white p-4 text-center marvel-shadow"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                HQ DASHBOARD
              </Link>
              <button 
                onClick={handleLogout}
                className="font-bangers text-2xl ink-border bg-[#0c0c0c] text-white p-4 text-center marvel-shadow"
              >
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/candidate/login" 
                className="font-bangers text-3xl ink-border bg-[#f7bf00] text-[#0c0c0c] p-4 text-center marvel-shadow clip-panel"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                HERO LOGIN
              </Link>
              <Link 
                to="/employer/login" 
                className="font-bangers text-3xl ink-border bg-[#0b2242] text-white p-4 text-center marvel-shadow clip-panel-alt"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                LEADER LOGIN
              </Link>
              <Link 
                to="/register" 
                className="font-bangers text-3xl ink-border bg-[#e23636] text-white p-4 text-center marvel-shadow transform scale-105"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ASSEMBLE NOW!
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
