'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, Loader2, Download, Share2, Play, RefreshCw } from 'lucide-react';

interface GeneratedVideo {
  id: string;
  prompt: string;
  videoUrl: string;
  thumbnail: string;
  duration: number;
  timestamp: Date;
}

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedVideo, setGeneratedVideo] = useState<GeneratedVideo | null>(null);

  const examplePrompts = [
    "A serene beach at sunset with waves gently crashing on the shore",
    "A bustling futuristic city with flying cars and neon lights",
    "A cute cat playing with a ball of yarn in slow motion",
    "An astronaut floating in space with Earth in the background",
    "A magical forest with glowing mushrooms and fireflies",
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setProgress(0);
    setGeneratedVideo(null);

    // Simulate video generation progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 5;
      });
    }, 200);

    // Simulate API call
    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      // Generate a simulated video with animated gradient
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        // Create gradient animation frames
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(0.5, '#764ba2');
        gradient.addColorStop(1, '#f093fb');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add text
        ctx.fillStyle = 'white';
        ctx.font = 'bold 60px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        const lines = prompt.split(' ');
        const lineHeight = 80;
        const startY = canvas.height / 2 - (lines.length * lineHeight) / 2;

        lines.forEach((line, i) => {
          ctx.fillText(line, canvas.width / 2, startY + i * lineHeight);
        });

        const thumbnail = canvas.toDataURL('image/jpeg');

        setGeneratedVideo({
          id: Date.now().toString(),
          prompt,
          videoUrl: thumbnail, // Using static image for demo
          thumbnail,
          duration,
          timestamp: new Date(),
        });
      }

      setIsGenerating(false);

      // Save to gallery
      const savedVideos = JSON.parse(localStorage.getItem('soraVideos') || '[]');
      savedVideos.unshift({
        id: Date.now().toString(),
        prompt,
        videoUrl: canvas.toDataURL('image/jpeg'),
        thumbnail: canvas.toDataURL('image/jpeg'),
        duration,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('soraVideos', JSON.stringify(savedVideos.slice(0, 20)));
    }, 4000);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-3xl p-8 mb-8"
      >
        <div className="space-y-6">
          {/* Prompt Input */}
          <div>
            <label className="block text-sm font-medium mb-3 text-gray-300">
              Describe your video
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="A majestic mountain landscape at sunrise with mist rolling through the valleys..."
              className="w-full h-32 px-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none text-white placeholder-gray-500"
              disabled={isGenerating}
            />
          </div>

          {/* Example Prompts */}
          <div>
            <label className="block text-sm font-medium mb-3 text-gray-300">
              Quick examples
            </label>
            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((example, index) => (
                <button
                  key={index}
                  onClick={() => setPrompt(example)}
                  disabled={isGenerating}
                  className="px-4 py-2 text-sm bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>

          {/* Duration Slider */}
          <div>
            <label className="block text-sm font-medium mb-3 text-gray-300">
              Duration: {duration} seconds
            </label>
            <input
              type="range"
              min="3"
              max="60"
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              disabled={isGenerating}
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #667eea 0%, #764ba2 ${((duration - 3) / 57) * 100}%, rgba(255,255,255,0.1) ${((duration - 3) / 57) * 100}%, rgba(255,255,255,0.1) 100%)`
              }}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-2xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Video... {progress}%
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Video
              </>
            )}
          </button>
        </div>

        {/* Progress Bar */}
        <AnimatePresence>
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6"
            >
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-600 to-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              <p className="text-center text-sm text-gray-400 mt-3">
                {progress < 30 && "Analyzing prompt..."}
                {progress >= 30 && progress < 60 && "Generating frames..."}
                {progress >= 60 && progress < 90 && "Applying AI enhancements..."}
                {progress >= 90 && "Finalizing video..."}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Generated Video Display */}
      <AnimatePresence>
        {generatedVideo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-effect rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Play className="w-6 h-6 text-purple-400" />
              Generated Video
            </h3>

            <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-4 video-container">
              <img
                src={generatedVideo.videoUrl}
                alt={generatedVideo.prompt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/50 hover:bg-black/30 transition-all cursor-pointer group">
                <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-10 h-10 text-black ml-1" fill="black" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-sm text-gray-400 mb-1">Prompt</p>
                <p className="font-medium">{generatedVideo.prompt}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">Duration</p>
                <p className="font-medium">{generatedVideo.duration}s</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download
              </button>
              <button className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium transition-all flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" />
                Share
              </button>
              <button
                onClick={() => setGeneratedVideo(null)}
                className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl font-medium transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
                New
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
