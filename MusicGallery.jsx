import React from 'react';
import { motion } from 'framer-motion';
import { Music2, Disc3, Headphones } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const MusicGallery = () => {
  const musicTracks = [
    { id: 1, title: 'Summer Vibes', artist: 'Gasentra Pajampangan', genre: 'Pop', image: 'Colorful summer music album cover', icon: Music2, },
    { id: 2, title: 'Night Rhythm', artist: 'Gasentra Pajampangan', genre: 'Electronic', image: 'Night city lights music cover', icon: Disc3, },
    { id: 3, title: 'Acoustic Dreams', artist: 'Gasentra Pajampangan', genre: 'Acoustic', image: 'Acoustic guitar close-up', icon: Headphones, },
    { id: 4, title: 'Rock Anthem', artist: 'Gasentra Pajampangan', genre: 'Rock', image: 'Electric guitar with amplifier', icon: Music2, },
    { id: 5, title: 'Jazz Fusion', artist: 'Gasentra Pajampangan', genre: 'Jazz', image: 'Jazz saxophone in spotlight', icon: Disc3, },
    { id: 6, title: 'Chill Beats', artist: 'Gasentra Pajampangan', genre: 'Lo-fi', image: 'Cozy music studio setup', icon: Headphones, },
  ];

  const handlePlayClick = (track) => {
    toast({
      title: "🎵 Music Player Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  return (
    <section id="music" className="py-20 px-4 relative bg-[#F5F5DC]">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Music2 className="text-[#C8A97E]" size={48} />
            <h1 className="text-5xl font-bold text-gradient">Music Gallery</h1>
          </div>
          <p className="text-xl text-[#604439] max-w-2xl mx-auto">
            Explore our collection of amazing tracks across different genres
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {musicTracks.map((track, index) => {
            const IconComponent = track.icon;
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-effect rounded-3xl overflow-hidden group cursor-pointer bg-white/40"
                onClick={() => handlePlayClick(track)}
              >
                <div className="relative overflow-hidden h-64">
                  <img alt={track.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"  src="https://images.unsplash.com/photo-1679472091575-dc7805026a72" />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
                  
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="bg-gradient-to-r from-[#8B4513] to-[#C8A97E] rounded-full p-6">
                      <IconComponent className="text-white" size={40} />
                    </div>
                  </motion.div>

                  <div className="absolute top-4 right-4 glass-effect rounded-full px-4 py-2 text-[#3A3A3A] bg-white/30">
                    <span className="text-sm font-semibold">{track.genre}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#3A3A3A] mb-2">{track.title}</h3>
                  <p className="text-[#604439] flex items-center gap-2">
                    <Music2 size={16} className="text-[#C8A97E]" />
                    {track.artist}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MusicGallery;