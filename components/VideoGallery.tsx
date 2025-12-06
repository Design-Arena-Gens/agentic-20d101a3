'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Download, Trash2, Clock } from 'lucide-react';

interface Video {
  id: string;
  prompt: string;
  videoUrl: string;
  thumbnail: string;
  duration: number;
  timestamp: string;
}

export default function VideoGallery() {
  const [videos, setVideos] = useState<Video[]>([]);

  useEffect(() => {
    const savedVideos = JSON.parse(localStorage.getItem('soraVideos') || '[]');
    setVideos(savedVideos);
  }, []);

  const handleDelete = (id: string) => {
    const updatedVideos = videos.filter(v => v.id !== id);
    setVideos(updatedVideos);
    localStorage.setItem('soraVideos', JSON.stringify(updatedVideos));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (videos.length === 0) {
    return (
      <div className="text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-3xl p-12 max-w-md mx-auto"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Play className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-bold mb-3">No videos yet</h3>
          <p className="text-gray-400 mb-6">
            Start generating amazing videos from your imagination
          </p>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('switchTab', { detail: 'generate' }))}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl font-semibold transition-all"
          >
            Create Your First Video
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Your Videos</h2>
        <p className="text-gray-400">View and manage your generated videos</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-effect rounded-2xl overflow-hidden hover:bg-white/10 transition-all group"
          >
            {/* Thumbnail */}
            <div className="relative aspect-video bg-black video-container">
              <img
                src={video.thumbnail}
                alt={video.prompt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 text-black ml-1" fill="black" />
                </div>
              </div>
              <div className="absolute top-3 right-3 px-3 py-1 bg-black/70 rounded-full text-sm flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {video.duration}s
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <p className="font-medium mb-2 line-clamp-2">{video.prompt}</p>
              <p className="text-sm text-gray-400 mb-4">
                {formatDate(video.timestamp)}
              </p>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button
                  onClick={() => handleDelete(video.id)}
                  className="py-2 px-3 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-sm font-medium transition-all text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
