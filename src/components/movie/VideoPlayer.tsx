// ============================================================
// VIDEO PLAYER COMPONENT
// ============================================================

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize, Settings } from 'lucide-react';
import { cn, getYoutubeThumbnail } from '@/lib/utils';

interface VideoPlayerProps {
  videoKey: string;
  title?: string;
  autoPlay?: boolean;
  muted?: boolean;
  onEnded?: () => void;
  className?: string;
}

export function VideoPlayer({ videoKey, title, autoPlay = false, muted = true, className }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);

  const embedUrl = `https://www.youtube.com/embed/${videoKey}?autoplay=${isPlaying ? 1 : 0}&mute=${isMuted ? 1 : 0}&modestbranding=1&rel=0`;

  return (
    <div
      className={cn('relative group bg-black aspect-video', className)}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <iframe
        src={embedUrl}
        title={title || 'Video Player'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
      />

      <motion.div
        initial={false}
        animate={{ opacity: showControls ? 1 : 0 }}
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"
      />

      {title && showControls && (
        <div className="absolute top-4 left-4 pointer-events-none">
          <h3 className="text-white font-semibold">{title}</h3>
        </div>
      )}

      <motion.div
        initial={false}
        animate={{ opacity: showControls ? 1 : 0, y: showControls ? 0 : 10 }}
        className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none"
      >
        <div className="flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsPlaying(!isPlaying)} className="hover:scale-110 transition-transform">
              {isPlaying ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white fill-white" />}
            </button>
            <button onClick={() => setIsMuted(!isMuted)} className="hover:scale-110 transition-transform">
              {isMuted ? <VolumeX className="w-6 h-6 text-white" /> : <Volume2 className="w-6 h-6 text-white" />}
            </button>
          </div>
          <div className="flex items-center gap-4">
            <button className="hover:scale-110 transition-transform">
              <Settings className="w-5 h-5 text-white" />
            </button>
            <button onClick={() => setIsFullscreen(!isFullscreen)} className="hover:scale-110 transition-transform">
              {isFullscreen ? <Minimize className="w-6 h-6 text-white" /> : <Maximize className="w-6 h-6 text-white" />}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

interface VideoThumbnailProps {
  videoKey: string;
  title?: string;
  onClick?: () => void;
  className?: string;
}

export function VideoThumbnail({ videoKey, title, onClick, className }: VideoThumbnailProps) {
  return (
    <button onClick={onClick} className={cn('relative aspect-video bg-zinc-900 rounded overflow-hidden group', className)}>
      <Image
        src={getYoutubeThumbnail(videoKey)}
        alt={title || 'Video'}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <Play className="w-12 h-12 text-white fill-white" />
      </div>
      {title && (
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black to-transparent">
          <p className="text-sm text-white line-clamp-1">{title}</p>
        </div>
      )}
    </button>
  );
}