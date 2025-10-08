import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { Music, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'Videos', path: '/videos' },
    { name: 'Music', path: '/music' },
    { name: 'About', path: '/about' },
  ];

  const activeLinkStyle = {
    color: '#8B4513',
    transform: 'scale(1.1)',
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 left-0 right-0 z-50 glass-effect"
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
            <Music className="w-8 h-8 text-[#8B4513]" />
            <span className="text-2xl font-bold text-gradient">Gasentra Pajampangan</span>
          </motion.div>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              style={({ isActive }) => (isActive ? activeLinkStyle : {})}
              className="text-[#3A3A3A] hover:text-[#8B4513] transition-colors font-medium"
            >
              {item.name}
            </NavLink>
          ))}
          <Button className="bg-gradient-to-r from-[#8B4513] to-[#C8A97E] hover:from-[#C8A97E] hover:to-[#8B4513] text-white">
            Subscribe
          </Button>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-[#3A3A3A]"
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass-effect border-t border-white/20"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {menuItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className="text-[#3A3A3A] hover:text-[#8B4513] transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
                style={({ isActive }) => (isActive ? activeLinkStyle : {})}
              >
                {item.name}
              </NavLink>
            ))}
            <Button className="bg-gradient-to-r from-[#8B4513] to-[#C8A97E] hover:from-[#C8A97E] hover:to-[#8B4513] text-white w-full">
              Subscribe
            </Button>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;