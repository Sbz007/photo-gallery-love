import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const carouselPhrases = [
  {
    text: "Rompeme por dentro, pero no me dejes ir",
    emoji: "💬",
  },
  {
    text: "No quiero pensar en lo que esta pasando, solo quiero sentirlo",
    emoji: "✨",
  },
  {
    text: "Cada mensaje tuyo es mi parte favorita del día",
    emoji: "💝",
  },
  {
    text: "Correria detras de ti aunque nos sigan 2 perros",
    emoji: "🤝",
  },
  {
    text: "Me gustas así, sin maquillaje, sin filtros, sin pretensiones",
    emoji: "💫",
  },
];

const PhrasesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % carouselPhrases.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselPhrases.length) % carouselPhrases.length);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Quote className="w-8 h-8 mx-auto mb-4 text-primary rotate-180" />
          <h2 className="text-3xl md:text-4xl font-display italic text-foreground">
            Cosas que deseo
          </h2>
        </div>

        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div className="glass-card rounded-3xl p-10 md:p-14 text-center min-h-[200px] flex flex-col items-center justify-center">
            <span className="text-4xl mb-6 animate-pulse-soft">
              {carouselPhrases[currentIndex].emoji}
            </span>
            <p className="text-xl md:text-2xl font-display italic text-foreground leading-relaxed">
              "{carouselPhrases[currentIndex].text}"
            </p>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:-left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 md:-right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {carouselPhrases.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "bg-primary w-6" 
                    : "bg-border hover:bg-muted-foreground"
                }`}
                aria-label={`Ir a frase ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhrasesCarousel;
