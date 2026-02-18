import { useState } from "react";
import { Heart, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Property } from "@/types/property";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  onWishlistToggle: (propertyId: string) => void;
  isWishlisted: boolean;
  onClick: () => void;
}

export function PropertyCard({ property, onWishlistToggle, isWishlisted, onClick }: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onWishlistToggle(property.id);
  };

  return (
    <div
      className={cn(
        "group cursor-pointer transition-all duration-200 ease-out",
        isHovered && "transform -translate-y-1"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-softBeige mb-3">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          className={cn(
            "w-full h-full object-cover transition-transform duration-300",
            isHovered && "scale-105"
          )}
        />
        
        {/* Shadow overlay on hover */}
        <div 
          className={cn(
            "absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20 opacity-0 transition-opacity duration-300",
            isHovered && "opacity-100"
          )}
        />

        {/* Wishlist Heart */}
        <button
          onClick={handleWishlistClick}
          className={cn(
            "absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm transition-all duration-200",
            isHovered || isWishlisted ? "opacity-100 scale-100" : "opacity-0 scale-90",
            "hover:bg-white hover:scale-110"
          )}
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-all duration-200",
              isWishlisted ? "fill-coral text-coral" : "text-charcoal"
            )}
          />
        </button>

        {/* Navigation Arrows */}
        {property.images.length > 1 && isHovered && (
          <>
            <button
              onClick={handlePrevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 hover:scale-110"
            >
              <ChevronLeft className="w-4 h-4 text-charcoal" />
            </button>
            <button
              onClick={handleNextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 hover:scale-110"
            >
              <ChevronRight className="w-4 h-4 text-charcoal" />
            </button>
          </>
        )}

        {/* Dots Indicator */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, index) => (
              <div
                key={index}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-all duration-200",
                  index === currentImageIndex
                    ? "bg-white w-6"
                    : "bg-white/60"
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-charcoal text-base leading-snug line-clamp-1">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-charcoal text-charcoal" />
            <span className="text-sm font-medium text-charcoal">{property.rating}</span>
          </div>
        </div>

        <p className="text-sm text-mediumGray">{property.location}</p>

        <p className="text-sm text-mediumGray">
          {property.guests} guests · {property.bedrooms} bedrooms · {property.beds} beds
        </p>

        <div className="pt-1">
          <p className="text-charcoal">
            <span className="font-data font-bold text-base">${property.price}</span>
            <span className="text-sm text-mediumGray"> / night</span>
          </p>
        </div>
      </div>
    </div>
  );
}
