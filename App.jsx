import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';
import HomePage from '@/pages/HomePage';
import VideosPage from '@/pages/VideosPage';
import MusicPage from '@/pages/MusicPage';
import AboutPage from '@/pages/AboutPage';

function App() {
  return (
    <>
      <Helmet>
        <title>Gasentra Pajampangan - Music & YouTube Channel</title>
        <meta name="description" content="Gasentra Pajampangan - Your ultimate destination for amazing music and YouTube content. Discover, listen, and enjoy!" />
      </Helmet>
      
      <Router>
        <div className="min-h-screen relative overflow-hidden bg-cream-50 flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/videos" element={<VideosPage />} />
              <Route path="/music" element={<MusicPage />} />
              <Route path="/about" element={<AboutPage />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    </>
  );
}

export default App;