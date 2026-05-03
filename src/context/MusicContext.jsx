/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useRef } from 'react';

export const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('musicHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(new Audio());

  const playTrack = (track) => {
    setCurrentTrack(track);
    audioRef.current.src = track.preview;
    audioRef.current.play();
    setIsPlaying(true);

    setHistory(prev => {
      const newHistory = [track, ...prev.filter(t => t.id !== track.id)].slice(0, 5);
      localStorage.setItem('musicHistory', JSON.stringify(newHistory));
      return newHistory;
    });
  };

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      if (audioRef.current.src) audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('musicHistory');
  };

  return (
    <MusicContext.Provider value={{ currentTrack, playTrack, isPlaying, audioRef, history, clearHistory, togglePlay }}>
      {children}
    </MusicContext.Provider>
  );
};