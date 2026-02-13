import { Heart } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Decorative floating hearts */}
      <div className="absolute inset-0 pointer-events-none">
        <Heart className="absolute top-20 left-[15%] w-4 h-4 text-primary/30 animate-float" style={{ animationDelay: "0s" }} />
        <Heart className="absolute top-40 right-[20%] w-6 h-6 text-primary/20 animate-float" style={{ animationDelay: "1s" }} />
        <Heart className="absolute bottom-32 left-[25%] w-5 h-5 text-primary/25 animate-float" style={{ animationDelay: "2s" }} />
        <Heart className="absolute top-1/3 right-[10%] w-3 h-3 text-rose-glow/40 animate-float" style={{ animationDelay: "0.5s" }} />
        <Heart className="absolute bottom-20 right-[30%] w-4 h-4 text-primary/20 animate-float" style={{ animationDelay: "1.5s" }} />
      </div>

      {/* Main content */}
      <div className="text-center max-w-2xl mx-auto relative z-10">
        <div className="animate-fade-up">
          <Heart className="w-12 h-12 mx-auto mb-6 text-primary animate-heart-beat" />
        </div>
        
        <h1 
          className="text-5xl md:text-7xl font-display italic mb-6 text-gradient animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Para Valentina
        </h1>
        
        <p 
          className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          1 millón de peleas
          <br className="hidden md:block" />
          2 millones de reconcialiaciones
        </p>

        <div 
          className="mt-12 animate-fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <p className="text-sm text-muted-foreground/70 font-medium tracking-wide uppercase">
            De Sebastián, con cariño
          </p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-fade-up"
        style={{ animationDelay: "1s" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary/50 rounded-full animate-pulse-soft" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
