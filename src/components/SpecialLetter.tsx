import { useState } from "react";
import { Heart, Mail, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const SpecialLetter = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 px-6">
      <div className="max-w-xl mx-auto text-center">
        {!isOpen ? (
          <div className="animate-fade-up">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-8 romantic-glow">
              <Mail className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display italic text-foreground mb-4">
              Una carta especial
            </h2>
            <p className="text-muted-foreground mb-8">
              Y bueno, tu saludo por tu cumple mi Val. Todo lo que siento en una cartita como antes...
            </p>
            <Button
              onClick={() => setIsOpen(true)}
              className="bg-primary hover:bg-rose-deep text-primary-foreground px-8 py-6 rounded-full text-lg font-medium transition-all duration-300 hover:scale-105 romantic-glow"
            >
              <Heart className="w-5 h-5 mr-2 animate-heart-beat" />
              Abrir carta
            </Button>
          </div>
        ) : (
          <div className="animate-fade-up">
            <div className="glass-card rounded-3xl p-8 md:p-12 relative text-left romantic-glow">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Cerrar carta"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-primary animate-sparkle" />
                <span className="text-sm text-muted-foreground font-medium">
                  Para Valentina
                </span>
              </div>

              <div className="space-y-4 text-foreground leading-relaxed">
                <p className="font-display italic text-2xl text-gradient">
                  Val,
                </p>
                <p>
                  Feliz cumple mi Valiiii 🎂, eres la persona mas importante que conocí en mi vida y a la que mas quiero 🥰. No sabes lo emocionado 🥹 aue estoy de que por fin puedo desearte un feliz cumpleaños despues de 4 años como te lo mereces reina 👑.
                </p>
                <p>
                  Durante estos ultimos meses de amistad/romance hiciste que me sienta mas vivo, con problemas y alegrias. Y aunque aveces no nos entendamos tan bien se que el amor y estima que te tengo  es mas fuerte que cualquier otra cosa mi niña ❤️.
                </p>
                <p>
                  Nunca me arrepentiré de estar contigo y amarte con toda mi vida porque se que eres una chica fantastica, guapa, linda y muy alegré. Espero que nunca cambies tu forma de ser y siempre que te vea sea con esa hermosa sonrisa que tanto me gusta 😊
                </p>
                <p>
                  Siempre recordaré nuestras travesuras de pequeños y la relación loca que tuvimos, fue una etapa de mi vida que nunca voy a olvidar. Pase lo que pase siempre llevaré esos recuerdos conmigo hasta el día en el que me muera 💀. Por ultimo te deseo exitos en tus metas personales, que este año mas de vida te sirva pars aprender mucho y ser mejor persona con tus familiares y amigos. Siempre estaré para ti cuando lo necesites. Juré estar contigo toda la vida y aunque no este fisicamente siempre me mantendre vivo en tu corazoncito 🥺
                </p>
                <p className="font-medium pt-4">
                  Feliz vida, mi vida ❤️
                </p>
                <p className="font-display italic text-xl text-primary">
                  Sebas
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 mt-8 pt-6 border-t border-border/50">
                <Heart className="w-4 h-4 text-primary fill-primary" />
                <Heart className="w-5 h-5 text-primary fill-primary animate-heart-beat" />
                <Heart className="w-4 h-4 text-primary fill-primary" />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SpecialLetter;
