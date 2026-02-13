import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Add your audio file path here:
  const audioSrc = "/music/Lanita.mp3";


  useEffect(() => {
    const timer = setTimeout(() => setShowPlayer(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  if (!showPlayer) return null;

  return (
    <>
      {audioSrc && <audio ref={audioRef} src={audioSrc} loop />}
      
      <div 
        className={`
          fixed bottom-6 right-6 z-40
          transition-all duration-500 ease-out
          ${showPlayer ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}
        `}
      >
        <div className="glass-card rounded-full p-2 flex items-center gap-2 romantic-glow">
          <button
            onClick={togglePlay}
            className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground hover:bg-rose-deep transition-colors"
            aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
          
          <div className="pr-2 flex items-center gap-2">
            <div className="text-left">
              <p className="text-xs font-medium text-foreground leading-tight">
                Terrence Loves You
              </p>
              <p className="text-xs text-muted-foreground leading-tight">
                Lana Del Rey
              </p>
            </div>
            
            <button
              onClick={toggleMute}
              className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label={isMuted ? "Activar sonido" : "Silenciar"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {isPlaying && (
          <div className="absolute -top-1 -right-1 flex items-end gap-0.5 h-4">
            <span className="w-1 bg-primary rounded-full animate-pulse" style={{ height: "60%", animationDelay: "0ms" }} />
            <span className="w-1 bg-primary rounded-full animate-pulse" style={{ height: "100%", animationDelay: "150ms" }} />
            <span className="w-1 bg-primary rounded-full animate-pulse" style={{ height: "40%", animationDelay: "300ms" }} />
          </div>
        )}
      </div>
    </>
  );
};

export default MusicPlayer;
