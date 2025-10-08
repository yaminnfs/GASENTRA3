import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Music, Youtube, Instagram, Facebook, Twitter } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleSocialClick = (platform) => {
    toast({
      title: `🚧 ${platform} Link Coming Soon!`,
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const socialLinks = [
    { icon: Youtube, name: 'YouTube', color: 'text-red-600', hover: 'hover:bg-red-600/20' },
    { icon: Instagram, name: 'Instagram', color: 'text-pink-600', hover: 'hover:bg-pink-600/20' },
    { icon: Facebook, name: 'Facebook', color: 'text-blue-600', hover: 'hover:bg-blue-600/20' },
    { icon: Twitter, name: 'Twitter', color: 'text-sky-500', hover: 'hover:bg-sky-500/20' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Videos', path: '/videos' },
    { name: 'Music', path: '/music' },
    { name: 'About', path: '/about' },
  ];

  return (
    <footer className="relative py-12 px-4 bg-[#FFF8E7] border-t border-[#D2B48C]/30">
      <div className="container mx-auto text-[#3A3A3A]">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Music className="w-8 h-8 text-[#8B4513]" />
              <span className="text-2xl font-bold text-gradient">Gasentra Pajampangan</span>
            </div>
            <p className="text-[#604439]">
              Your ultimate destination for amazing music and YouTube content. Join our community today!
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-[#604439] hover:text-[#8B4513] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <motion.button
                    key={social.name}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleSocialClick(social.name)}
                    className={`glass-effect p-3 rounded-full ${social.color} ${social.hover} transition-all bg-white/40`}
                  >
                    <IconComponent size={24} />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-[#D2B48C]/30 pt-8 text-center">
          <p className="text-[#604439]">
            © 2025 Gasentra Pajampangan. All rights reserved. Made with ❤️ and 🎵
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;