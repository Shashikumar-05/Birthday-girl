import React, { useState, useRef, useEffect } from 'react';
import type { MusicConfig } from '../types';
import { Play, Pause, Volume2, VolumeX, AlertCircle, Music } from 'lucide-react';
import { romanticSynthesizer } from '../utils/romanticMelody';

interface MusicPlayerProps {
  music: MusicConfig;
  onOpenMusicSettings?: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ music, onOpenMusicSettings }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [isMuted, setIsMuted] = useState(false);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync volume with audio element and fallback synthesizer
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
    romanticSynthesizer.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      romanticSynthesizer.pause();
    };
  }, []);

  const handleAudioError = () => {
    // When local mp3 file is not found (e.g. 404), switch gracefully to synthesized acoustic chimes
    setUseFallbackSynth(true);
    setInfoMessage('Playing ambient romantic chime composition (Drop mp3 in public/audio to play custom song)');
    setTimeout(() => setInfoMessage(null), 5000);

    if (isPlaying) {
      romanticSynthesizer.play();
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      // Pause
      if (useFallbackSynth) {
        romanticSynthesizer.pause();
      } else if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      // Play
      if (useFallbackSynth) {
        romanticSynthesizer.play();
        setIsPlaying(true);
      } else if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Audio tag failed to load local file -> switch to fallback synthesizer
            setUseFallbackSynth(true);
            romanticSynthesizer.play();
            setIsPlaying(true);
            setInfoMessage('Playing ambient romantic chime composition');
            setTimeout(() => setInfoMessage(null), 4000);
          });
      } else {
        setUseFallbackSynth(true);
        romanticSynthesizer.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <>
      {/* Hidden audio element for user-provided MP3 */}
      <audio
        ref={audioRef}
        src={music.audioSrc}
        preload="none"
        loop
        onError={handleAudioError}
        onEnded={() => setIsPlaying(false)}
      />

      {/* Floating Bottom Left Luxury Music Capsule */}
      <div className="fixed bottom-6 left-6 z-30 flex flex-col items-start gap-2 max-w-[90vw]">
        {infoMessage && (
          <div className="px-3.5 py-1.5 rounded-lg bg-midnight/90 border border-champagne/30 text-champagne text-[11px] font-sans flex items-center gap-1.5 shadow-xl backdrop-blur-md animate-fadeIn">
            <AlertCircle className="w-3.5 h-3.5 text-champagne shrink-0" />
            <span>{infoMessage}</span>
          </div>
        )}

        <div className="glass-panel rounded-full p-2 pr-4 flex items-center gap-3 border-champagne/25 shadow-2xl hover:border-champagne/40 transition-all duration-300">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-champagne ${
              isPlaying
                ? 'bg-gradient-to-tr from-burgundy to-rose text-ivory shadow-lg shadow-burgundy/40 scale-105'
                : 'bg-midnight text-champagne border border-champagne/40 hover:scale-105'
            }`}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          {/* Track Info & Visualizer Waves */}
          <div
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex flex-col cursor-pointer select-none"
          >
            <div className="flex items-center gap-2">
              <span className="font-cinzel text-xs text-champagne tracking-wider max-w-[140px] sm:max-w-[180px] truncate">
                {music.title || 'Our Romantic Melody'}
              </span>

              {/* Animated sound bars when playing */}
              {isPlaying && (
                <div className="flex items-end gap-0.5 h-3">
                  <span className="w-0.5 h-2 bg-champagne animate-pulse" />
                  <span className="w-0.5 h-3 bg-rose animate-bounce" />
                  <span className="w-0.5 h-1.5 bg-champagne animate-pulse" />
                </div>
              )}
            </div>

            <span className="font-sans text-[10px] text-ivory-muted/70">
              {useFallbackSynth ? 'Ambient Synthesizer' : music.artist || 'Tap for controls'}
            </span>
          </div>

          {/* Volume Control Button & Slider */}
          <div className="flex items-center gap-2 pl-2 border-l border-champagne/15">
            <button
              onClick={toggleMute}
              className="text-ivory-muted hover:text-champagne p-1 transition-colors focus:outline-none"
              aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="w-4 h-4 text-rose" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>

            {/* Slider */}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (isMuted) setIsMuted(false);
              }}
              className="w-16 sm:w-20 accent-champagne h-1.5 bg-midnight rounded-lg cursor-pointer"
              aria-label="Volume slider"
            />

            {/* Song Settings / Change Song Button */}
            {onOpenMusicSettings && (
              <button
                onClick={onOpenMusicSettings}
                title="Change or upload song"
                className="text-ivory-muted hover:text-champagne p-1 transition-colors focus:outline-none ml-1 hover:scale-110"
                aria-label="Change background song"
              >
                <Music className="w-3.5 h-3.5 text-champagne/80" />
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
