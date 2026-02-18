import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Property } from "@/types/property";
import { Star, ChevronLeft, ChevronRight, Wifi, Car, Utensils, Waves, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuickViewModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-5 h-5" />,
  Parking: <Car className="w-5 h-5" />,
  Kitchen: <Utensils className="w-5 h-5" />,
  Pool: <Waves className="w-5 h-5" />,
};

export function QuickViewModal({ property, isOpen, onClose }: QuickViewModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!property) return null;

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-0 gap-0">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Image Gallery */}
          <div className="relative aspect-square bg-softBeige">
            <img
              src={property.images[currentImageIndex]}
              alt={property.title}
              className="w-full h-full object-cover"
            />

            {/* Navigation Arrows */}
            {property.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 hover:scale-110 shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5 text-charcoal" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 backdrop-blur-sm hover:bg-white transition-all duration-200 hover:scale-110 shadow-lg"
                >
                  <ChevronRight className="w-5 h-5 text-charcoal" />
                </button>
              </>
            )}

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-charcoal/80 backdrop-blur-sm text-white text-sm font-body">
              {currentImageIndex + 1} / {property.images.length}
            </div>
          </div>

          {/* Property Details */}
          <div className="p-8 flex flex-col">
            {/* Header */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-sm font-body font-medium text-mediumGray uppercase tracking-wide">
                  {property.propertyType}
                </span>
                {property.isSuperhost && (
                  <div className="flex items-center gap-1 px-2 py-1 bg-coral/10 rounded-full">
                    <BadgeCheck className="w-3.5 h-3.5 text-coral" />
                    <span className="text-xs font-body font-semibold text-coral">Superhost</span>
                  </div>
                )}
              </div>

              <h2 className="font-display font-bold text-2xl text-charcoal leading-tight">
                {property.title}
              </h2>

              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-charcoal text-charcoal" />
                  <span className="font-semibold">{property.rating}</span>
                  <span className="text-mediumGray">({property.reviewCount} reviews)</span>
                </div>
                <span className="text-mediumGray">·</span>
                <span className="text-mediumGray">{property.location}</span>
              </div>
            </div>

            {/* Property Stats */}
            <div className="flex items-center gap-6 pb-6 border-b border-softBeige mb-6">
              <div className="text-center">
                <div className="font-data font-bold text-xl text-charcoal">{property.guests}</div>
                <div className="text-xs text-mediumGray font-body">Guests</div>
              </div>
              <div className="text-center">
                <div className="font-data font-bold text-xl text-charcoal">{property.bedrooms}</div>
                <div className="text-xs text-mediumGray font-body">Bedrooms</div>
              </div>
              <div className="text-center">
                <div className="font-data font-bold text-xl text-charcoal">{property.beds}</div>
                <div className="text-xs text-mediumGray font-body">Beds</div>
              </div>
              <div className="text-center">
                <div className="font-data font-bold text-xl text-charcoal">{property.baths}</div>
                <div className="text-xs text-mediumGray font-body">Baths</div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <p className="text-mediumGray font-body leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Amenities */}
            <div className="mb-6">
              <h3 className="font-display font-semibold text-lg mb-4">What this place offers</h3>
              <div className="grid grid-cols-2 gap-3">
                {property.amenities.slice(0, 6).map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3">
                    <div className="text-charcoal">
                      {amenityIcons[amenity] || <BadgeCheck className="w-5 h-5" />}
                    </div>
                    <span className="text-sm font-body text-charcoal">{amenity}</span>
                  </div>
                ))}
              </div>
              {property.amenities.length > 6 && (
                <button className="text-sm text-charcoal underline font-body font-medium mt-3">
                  Show all {property.amenities.length} amenities
                </button>
              )}
            </div>

            {/* Host Info */}
            <div className="flex items-center gap-4 mb-6 p-4 rounded-2xl bg-cream border border-softBeige">
              <img
                src={property.hostImage}
                alt={property.hostName}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-display font-semibold text-base">Hosted by {property.hostName}</h4>
                </div>
                <p className="text-sm text-mediumGray">Joined in {property.hostJoinedDate}</p>
              </div>
            </div>

            {/* Price & Reserve Button */}
            <div className="mt-auto pt-6 border-t border-softBeige">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-data font-bold text-3xl text-charcoal">
                      ${property.price}
                    </span>
                    <span className="text-mediumGray font-body">/ night</span>
                  </div>
                </div>
              </div>
              <Button className="w-full bg-coral hover:bg-coral/90 text-white rounded-xl h-14 font-body font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200">
                Reserve
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
