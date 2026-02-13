import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 text-center">
      <div className="flex items-center justify-center gap-2 text-muted-foreground">
        <span className="text-sm">Hecho con</span>
        <Heart className="w-4 h-4 text-primary fill-primary animate-heart-beat" />
        <span className="text-sm">para Val</span>
      </div>
      <p className="text-xs text-muted-foreground/50 mt-4">
        2022-2052 • Desde siempre para siempre
      </p>
    </footer>
  );
};

export default Footer;
