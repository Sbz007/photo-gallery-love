import { MessageCircle, Heart } from "lucide-react";

const MessageCard = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden romantic-glow">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Sebastián</p>
                <p className="text-sm text-muted-foreground">Ahora mismo</p>
              </div>
            </div>

            <div className="space-y-4 text-foreground">
              <p className="text-lg leading-relaxed">
                Hey Val, ¿sabes qué?
              </p>
              <p className="leading-relaxed">
                No necesito palabras perfectas para decirte lo que siento. 
                Solo necesito que sepas que cada mensaje tuyo me saca una sonrisa.
              </p>
              <p className="leading-relaxed">
                Me gusta que podamos hablar de todo y de nada. 
                Que nos riamos de las mismas tonterías. 
                Que no tengamos que fingir ser algo que no somos.
              </p>
              <p className="leading-relaxed font-medium">
                Eso es lo más bonito que tenemos. Que somos reales.
              </p>
            </div>

            <div className="flex items-center gap-2 mt-8 pt-6 border-t border-border/50">
              <Heart className="w-4 h-4 text-primary fill-primary animate-heart-beat" />
              <span className="text-sm text-muted-foreground">
                Por favor sigue bajando
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageCard;
