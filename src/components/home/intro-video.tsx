'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function IntroVideo() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    // Check if the user has already seen the intro in this session
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    if (!hasSeenIntro) {
      setShowVideo(true);
    }
  }, []);

  const handleVideoEnd = () => {
    sessionStorage.setItem('hasSeenIntro', 'true');
    setShowVideo(false);
  };

  if (!showVideo) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex items-center justify-center">
      <video
        src="/intro.mp4"
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnd}
        className="w-full h-full object-cover"
      />
      <Button 
        variant="outline" 
        className="absolute top-4 right-4 z-[10000] text-white border-white bg-black/50 hover:bg-white hover:text-black"
        onClick={handleVideoEnd}
      >
        Skip Intro
      </Button>
    </div>
  );
}
