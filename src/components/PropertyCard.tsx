import { useState } from "react";
import { Property } from "@/types/property";
import { Heart, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PropertyCardProps {
  property: Property;
  onFavoriteToggle?: (propertyId: string) => void;
  isFavorited?: boolean;
}

export default function PropertyCard({
  property,
  onFavoriteToggle,
  isFavorited = false,
}: PropertyCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(isFavorited);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    onFavoriteToggle?.(property.id);
  };

  return (
    <div
      className={cn(
        "group cursor-pointer transition-transform duration-200",
        isHovered && "scale-[1.02]"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Carousel */}
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-gray-100">
        <img
          src={property.images[currentImageIndex]}
          alt={property.title || property.location}
          className="w-full h-full object-cover"
        />

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 z-10 p-2 hover:scale-110 transition-transform"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart
            className={cn(
              "w-6 h-6 stroke-2 transition-colors",
              isFavorite
                ? "fill-[#FF385C] stroke-[#FF385C]"
                : "fill-black/30 stroke-white"
            )}
          />
        </button>

        {/* Navigation Arrows */}
        {property.images.length > 1 && (
          <>
            <button
              onClick={handlePrevImage}
              className={cn(
                "absolute left-3 top-1/2 -translate-y-1/2 z-10 p-1.5 bg-white rounded-full shadow-md transition-opacity",
                isHovered ? "opacity-100" : "opacity-0"
              )}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4 text-gray-800" />
            </button>
            <button
              onClick={handleNextImage}
              className={cn(
                "absolute right-3 top-1/2 -translate-y-1/2 z-10 p-1.5 bg-white rounded-full shadow-md transition-opacity",
                isHovered ? "opacity-100" : "opacity-0"
              )}
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4 text-gray-800" />
            </button>
          </>
        )}

        {/* Navigation Dots */}
        {property.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {property.images.map((_, index) => (
              <button
                key={index}
                onClick={(e) => handleDotClick(e, index)}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-all",
                  index === currentImageIndex
                    ? "bg-white w-2 h-2"
                    : "bg-white/60 hover:bg-white/80"
                )}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Property Details */}
      <div className="space-y-1">
        {/* Location and Rating */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 truncate">
              {property.location}
            </h3>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Star className="w-3.5 h-3.5 fill-gray-900 stroke-gray-900" />
            <span className="text-sm font-medium text-gray-900">
              {property.rating.toFixed(2)}
            </span>
            <span className="text-sm text-gray-600">
              ({property.reviewCount})
            </span>
          </div>
        </div>

        {/* Distance */}
        {property.distance && (
          <p className="text-sm text-gray-600">{property.distance}</p>
        )}

        {/* Superhost Badge */}
        {property.isSuperhost && (
          <Badge
            variant="secondary"
            className="text-xs font-medium bg-gray-100 text-gray-900 hover:bg-gray-100"
          >
            Superhost
          </Badge>
        )}

        {/* Date Range */}
        <p className="text-sm text-gray-600">{property.dateRange}</p>

        {/* Price */}
        <div className="pt-1">
          <span className="font-semibold text-gray-900">
            ${property.pricePerNight}
          </span>
          <span className="text-sm text-gray-600"> night</span>
        </div>
      </div>
    </div>
  );
}
