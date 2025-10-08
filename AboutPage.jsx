import React from 'react';
import { motion } from 'framer-motion';
import { Users, Music, Youtube } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="py-20 px-4 bg-[#F5F5DC]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Users className="text-[#8B4513]" size={48} />
            <h1 className="text-5xl font-bold text-gradient">About Us</h1>
          </div>
          <p className="text-xl text-[#604439] max-w-3xl mx-auto">
            Get to know the story and passion behind Gasentra Pajampangan.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              className="rounded-3xl shadow-2xl w-full h-auto object-cover"
              alt="Team of Gasentra Pajampangan smiling in a creative studio environment"
             src="https://images.unsplash.com/photo-1574518116777-3b9516469995" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-[#3A3A3A]">Our Story</h2>
            <p className="text-lg text-[#604439]">
              Gasentra Pajampangan was born from a shared passion for authentic music and creative storytelling. We believe that music is a universal language that connects souls, and our mission is to create content that resonates, inspires, and entertains.
            </p>
            <p className="text-lg text-[#604439]">
              From soulful melodies to high-energy beats, our journey is all about exploring the vast landscape of music and sharing it with the world through our YouTube channel.
            </p>
            <div className="flex gap-8 pt-4">
              <div className="flex items-center gap-3">
                <Music size={32} className="text-[#C8A97E]" />
                <div>
                  <h3 className="text-2xl font-bold">100+</h3>
                  <p className="text-[#604439]">Original Songs</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Youtube size={32} className="text-red-600" />
                <div>
                  <h3 className="text-2xl font-bold">5M+</h3>
                  <p className="text-[#604439]">Total Views</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;