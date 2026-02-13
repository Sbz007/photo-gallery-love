import { useState } from "react";
import { Camera, X } from "lucide-react";

interface Photo {
  id: number;
  caption: string;
  rotate: number;
  src: string;
}

const photos: Photo[] = [
  {
    id: 1,
    caption: "Tu carita hermosa",
    rotate: -3,
    src: "/photos/foto1.jfif",
  },
  {
    id: 2,
    caption: "Las fts q me tomas(ag)",
    rotate: 2,
    src: "/photos/xd.jfif",
  },
  {
    id: 3,
    caption: "Mi foto favoritaaaa",
    rotate: -2,
    src: "/photos/foto3.jfif",
  },
  {
    id: 4,
    caption: "La foto q no me gusta pq sonrioyagg",
    rotate: 4,
    src: "/photos/foto4.jfif",
  },
  {
    id: 5,
    caption: "Tu y yo somoss iguaales",
    rotate: -1,
    src: "/photos/foto5.jfif",
  },
  {
    id: 6,
    caption: "Sin palabras, la mejor foto juntos",
    rotate: 3,
    src: "/photos/foto6.jfif",
  },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <section className="py-24 px-6 bg-secondary/20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <Camera className="w-8 h-8 mx-auto mb-4 text-primary" />
          <h2 className="text-3xl md:text-4xl font-display italic text-foreground mb-4">
            Nuestros momentos
          </h2>
          <p className="text-muted-foreground">
            Cada foto cuenta una historia
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {photos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className="group cursor-pointer animate-fade-up"
              style={{
                animationDelay: `${index * 100}ms`,
                transform: `rotate(${photo.rotate}deg)`,
              }}
            >
              <div className="bg-card p-3 pb-12 rounded-sm shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:rotate-0 group-hover:shadow-xl">
                {/* Image */}
                <div className="aspect-square rounded-sm overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Caption */}
                <p className="text-center text-sm text-muted-foreground mt-3 font-medium">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-muted-foreground/60 mt-12">
         No hay mas juntos pq no tengo mas xd 
        </p>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative bg-card p-4 pb-10 rounded-sm shadow-2xl max-w-lg w-full animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-card flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image */}
            <div className="aspect-square rounded-sm overflow-hidden">
              <img
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Caption */}
            <p className="text-center text-lg text-foreground mt-4 font-display italic">
              {selectedPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default PhotoGallery;
