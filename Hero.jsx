import React from 'react';
import { motion } from 'framer-motion';
import { Play, Music2, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
const Hero = () => {
  const handleNotImplemented = () => {
    toast({
      title: "🚧 This feature isn't implemented yet!",
      description: "Don't worry! You can request it in your next prompt! 🚀"
    });
  };
  return <section id="home" className="relative min-h-[calc(100vh-80px)] flex items-center justify-center pt-20 px-4">
      <div className="absolute inset-0 overflow-hidden">
        <img alt="Elegant background with musical notes and soft cream colors" className="absolute inset-0 w-full h-full object-cover opacity-20" src="https://horizons-cdn.hostinger.com/80197325-7570-433a-92de-d06000284de5/gasentra-NPQCU.png" />

        <div className="absolute inset-0 bg-gradient-to-br from-[#F5F5DC]/50 via-[#DEB887]/50 to-[#F5F5DC]/50"></div>
        
        <motion.div animate={{
        scale: [1, 1.2, 1],
        rotate: [0, 180, 360]
      }} transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }} className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C8A97E]/20 rounded-full blur-3xl" />
        <motion.div animate={{
        scale: [1.2, 1, 1.2],
        rotate: [360, 180, 0]
      }} transition={{
        duration: 15,
        repeat: Infinity,
        ease: "linear"
      }} className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B4513]/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -50
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8
        }} className="space-y-6">
            <motion.h1 initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.2
          }} className="text-5xl md:text-7xl font-bold leading-tight">
              Welcome to
              <span className="block text-gradient">Gasentra Pajampangan</span>
            </motion.h1>

            <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.4
          }} className="text-xl text-[#604439]">Dive into the world of amazing music and captivating YouTube content. Experience the rhythm, feel the beat! </motion.p>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            delay: 0.6
          }} className="flex flex-wrap gap-4">
              <Button onClick={handleNotImplemented} size="lg" className="bg-gradient-to-r from-[#8B4513] to-[#C8A97E] hover:from-[#C8A97E] hover:to-[#8B4513] text-white font-bold">
                <Play className="mr-2" size={20} />
                Watch Now
              </Button>
              <Button onClick={handleNotImplemented} size="lg" variant="outline" className="border-2 border-[#8B4513] text-[#8B4513] hover:bg-[#8B4513] hover:text-white">
                <Music2 className="mr-2" size={20} />
                Explore Music
              </Button>
            </motion.div>

            <motion.div initial={{
            opacity: 0
          }} animate={{
            opacity: 1
          }} transition={{
            delay: 0.8
          }} className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Youtube className="text-red-600" size={32} />
                <div>
                  <p className="text-2xl font-bold text-[#3A3A3A]">10K+</p>
                  <p className="text-sm text-[#604439]">Subscribers</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Music2 className="text-[#C8A97E]" size={32} />
                <div>
                  <p className="text-2xl font-bold text-[#3A3A3A]">50+</p>
                  <p className="text-sm text-[#604439]">Music Videos</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.3
        }} className="relative hidden md:block">
            <div className="relative glass-effect rounded-3xl p-6 shadow-2xl">
              <img alt="A beautiful vinyl record player with an elegant design" className="rounded-2xl w-full h-auto shadow-lg" src="https://horizons-cdn.hostinger.com/80197325-7570-433a-92de-d06000284de5/whatsapp-image-2025-10-08-at-11.59.12-SFkfM.jpeg" />
              
              <motion.div animate={{
              y: [0, -10, 0]
            }} transition={{
              duration: 2,
              repeat: Infinity
            }} className="absolute -top-6 -right-6 glass-effect rounded-full p-4 shadow-xl">
                <Music2 className="text-[#C8A97E]" size={40} />
              </motion.div>

              <motion.div animate={{
              y: [0, 10, 0]
            }} transition={{
              duration: 2.5,
              repeat: Infinity
            }} className="absolute -bottom-6 -left-6 glass-effect rounded-full p-4 shadow-xl">
                <Play className="text-[#8B4513]" size={40} />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Hero;