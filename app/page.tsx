'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Video, Wand2, Clock, Film, Zap, Download, Share2 } from 'lucide-react';
import VideoGenerator from '@/components/VideoGenerator';
import VideoGallery from '@/components/VideoGallery';
import Hero from '@/components/Hero';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'generate' | 'gallery'>('generate');

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-blue-900/20" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-white/10 glass-effect sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <motion.div
                className="flex items-center gap-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold gradient-text">Sora AI</h1>
                  <p className="text-xs text-gray-400">Video Generation Platform</p>
                </div>
              </motion.div>

              <motion.nav
                className="flex gap-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <button
                  onClick={() => setActiveTab('generate')}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    activeTab === 'generate'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Wand2 className="w-4 h-4" />
                    Generate
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`px-6 py-2 rounded-full font-medium transition-all ${
                    activeTab === 'gallery'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Film className="w-4 h-4" />
                    Gallery
                  </span>
                </button>
              </motion.nav>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        {activeTab === 'generate' && <Hero />}

        {/* Main Content */}
        <div className="container mx-auto px-4 py-12">
          <AnimatePresence mode="wait">
            {activeTab === 'generate' ? (
              <motion.div
                key="generate"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <VideoGenerator />
              </motion.div>
            ) : (
              <motion.div
                key="gallery"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <VideoGallery />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Features Section */}
        {activeTab === 'generate' && (
          <div className="container mx-auto px-4 py-16">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-center mb-12">
                Powerful AI Video Generation
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    icon: <Zap className="w-8 h-8" />,
                    title: 'Lightning Fast',
                    description: 'Generate high-quality videos in seconds with our optimized AI models'
                  },
                  {
                    icon: <Video className="w-8 h-8" />,
                    title: 'High Quality',
                    description: 'Create stunning 1080p videos with smooth motion and realistic details'
                  },
                  {
                    icon: <Clock className="w-8 h-8" />,
                    title: 'Any Duration',
                    description: 'Generate videos from 3 to 60 seconds with precise control'
                  }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {/* Footer */}
        <footer className="border-t border-white/10 mt-20">
          <div className="container mx-auto px-4 py-8">
            <div className="text-center text-gray-400 text-sm">
              <p>© 2024 Sora AI. Advanced video generation powered by artificial intelligence.</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
