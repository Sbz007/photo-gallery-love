import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

const phrases = [
  "VETE A HABLAR CON LAS OTRAS",
  "HOLA INFIEL",
  "TU NO PUEDES TENER AMIGAS",
  "PORQUE ME HACES ESTO",
  "ESTAS ENFERMO",
  "CONTESTA NO ME DEJES EN VISTO",
  "SIEMPRE DICES LO MISMO",
  "CON QUIEN ESTAS AH?",
];

const PhrasesSection = () => {
  const [visiblePhrases, setVisiblePhrases] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          phrases.forEach((_, index) => {
            setTimeout(() => {
              setVisiblePhrases((prev) => [...prev, index]);
            }, index * 200);
          });
        }
      },
      { threshold: 0.2 }
    );

    const section = document.getElementById("phrases-section");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="phrases-section"
      className="py-24 px-6 relative"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Sparkles className="w-8 h-8 mx-auto mb-4 text-primary animate-sparkle" />
          <h2 className="text-3xl md:text-4xl font-display italic text-foreground mb-4">
            Lo que somos
          </h2>
          <p className="text-muted-foreground">
            Tan locos y desquisiados, celosos de nuestras sombras
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {phrases.map((phrase, index) => (
            <div
              key={index}
              className={`
                glass-card rounded-2xl p-6 
                transition-all duration-500 ease-out
                hover:scale-[1.02] hover:romantic-glow
                ${visiblePhrases.includes(index) 
                  ? "opacity-100 translate-y-0" 
                  : "opacity-0 translate-y-8"
                }
              `}
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              <p className="text-foreground font-medium text-lg leading-relaxed">
                "{phrase}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhrasesSection;
