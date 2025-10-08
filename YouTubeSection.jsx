import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Play } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const YouTubeSection = () => {
  const videos = [
    { id: 1, title: 'Latest Music Video', thumbnail: 'Modern music video production with band performing', },
    { id: 2, title: 'Behind The Scenes', thumbnail: 'Behind the scenes of music video recording', },
    { id: 3, title: 'Live Performance', thumbnail: 'Live concert performance with crowd', },
    { id: 4, title: 'Acoustic Session', thumbnail: 'Acoustic guitar session in studio', },
  ];

  const handleVideoClick = () => {
    toast({
      title: "🚧 Video Player Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section id="videos" className="py-20 px-4 relative bg-[#FFF8E7]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Youtube className="text-red-600" size={48} />
            <h1 className="text-5xl font-bold text-gradient">YouTube Channel</h1>
          </div>
          <p className="text-xl text-[#604439] max-w-2xl mx-auto">
            Check out our latest videos and subscribe for more amazing content!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-effect rounded-2xl overflow-hidden cursor-pointer group bg-white/30"
              onClick={handleVideoClick}
            >
              <div className="relative overflow-hidden">
                <img alt={video.thumbnail} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" src="https://images.unsplash.com/photo-1567443024551-f3e3cc2be870" />
                
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="bg-red-600 rounded-full p-4"
                  >
                    <Play className="text-white" size={32} fill="white" />
                  </motion.div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-[#3A3A3A] mb-2">{video.title}</h3>
                <div className="flex items-center gap-2 text-sm text-[#604439]">
                  <Youtube size={16} className="text-red-600" />
                  <span>Gasentra Pajampangan</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;