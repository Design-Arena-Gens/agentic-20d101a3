'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative py-20 overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect mb-6">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-gray-300">Powered by Advanced AI</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Create Stunning Videos
            <br />
            <span className="gradient-text">From Your Imagination</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Transform text descriptions into high-quality videos with our state-of-the-art AI model.
            Just describe what you want to see, and watch it come to life.
          </p>
        </motion.div>

        {/* Floating Animation Elements */}
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl animate-float" />
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
}
