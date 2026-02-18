import { useState, useEffect, useCallback } from "react";
import { Property, FilterState } from "@/types/property";
import { mockProperties } from "@/data/mockProperties";
import { FilterBar } from "@/components/FilterBar";
import { PropertyCard } from "@/components/PropertyCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Map } from "lucide-react";
import { useWishlist } from "@/hooks/useWishlist";

export function PropertyExplorer() {
  const [filters, setFilters] = useState<FilterState>({
    dates: { from: undefined, to: undefined },
    guests: 1,
    priceRange: [0, 2000],
    propertyTypes: [],
  });

  const { wishlisted, toggleWishlist } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [displayedProperties, setDisplayedProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [animateCards, setAnimateCards] = useState(false);

  // Filter properties based on current filters
  const filteredProperties = mockProperties.filter((property) => {
    // Price filter
    if (property.price < filters.priceRange[0] || property.price > filters.priceRange[1]) {
      return false;
    }

    // Guests filter
    if (property.guests < filters.guests) {
      return false;
    }

    // Property type filter
    if (filters.propertyTypes.length > 0 && !filters.propertyTypes.includes(property.propertyType)) {
      return false;
    }

    return true;
  });

  // Initial load of properties
  useEffect(() => {
    setDisplayedProperties(filteredProperties.slice(0, 6));
    setHasMore(filteredProperties.length > 6);
    setAnimateCards(true);
  }, []);

  // Update displayed properties when filters change
  useEffect(() => {
    setIsLoading(true);
    setAnimateCards(false);
    
    // Simulate filtering delay for smooth transition
    const timer = setTimeout(() => {
      setDisplayedProperties(filteredProperties.slice(0, 6));
      setHasMore(filteredProperties.length > 6);
      setIsLoading(false);
      setAnimateCards(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [filters]);

  // Handle scroll for filter bar blur effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load more properties
  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    
    // Simulate loading delay
    setTimeout(() => {
      const currentLength = displayedProperties.length;
      const newProperties = filteredProperties.slice(currentLength, currentLength + 6);
      setDisplayedProperties((prev) => [...prev, ...newProperties]);
      setHasMore(currentLength + newProperties.length < filteredProperties.length);
      setIsLoading(false);
    }, 500);
  }, [displayedProperties.length, filteredProperties, isLoading, hasMore]);

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
    setIsQuickViewOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="border-b border-softBeige bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <h1 className="font-display font-bold text-4xl text-charcoal">Discover Your Next Stay</h1>
          <p className="text-mediumGray font-body mt-2">
            Unique accommodations for every journey
          </p>
        </div>
      </header>

      {/* Filter Bar */}
      <FilterBar filters={filters} onFilterChange={setFilters} isScrolled={isScrolled} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Results Count */}
        <div className="mb-8">
          <p className="text-mediumGray font-body">
            {filteredProperties.length} {filteredProperties.length === 1 ? "property" : "properties"} available
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedProperties.map((property, index) => (
            <div
              key={property.id}
              className={`opacity-0 ${animateCards ? 'animate-fade-in' : ''}`}
              style={{
                animationDelay: `${index * 50}ms`,
                animationFillMode: 'forwards'
              }}
            >
              <PropertyCard
                property={property}
                onWishlistToggle={toggleWishlist}
                isWishlisted={wishlisted.has(property.id)}
                onClick={() => handlePropertyClick(property)}
              />
            </div>
          ))}

          {/* Loading Skeletons */}
          {isLoading &&
            Array.from({ length: 6 }).map((_, index) => (
              <div key={`skeleton-${index}`} className="space-y-3">
                <Skeleton className="aspect-[4/3] rounded-2xl" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
        </div>

        {/* Load More Button */}
        {hasMore && !isLoading && (
          <div className="flex justify-center">
            <Button
              onClick={loadMore}
              variant="outline"
              className="h-12 px-8 rounded-full border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white transition-all duration-200 font-body font-semibold"
            >
              Load More Properties
            </Button>
          </div>
        )}

        {/* No Results */}
        {displayedProperties.length === 0 && !isLoading && (
          <div className="text-center py-16">
            <p className="text-mediumGray font-body text-lg">
              No properties match your filters. Try adjusting your search criteria.
            </p>
          </div>
        )}
      </main>

      {/* Map Toggle Button (Floating) */}
      <Button
        className="fixed bottom-8 left-1/2 -translate-x-1/2 h-14 px-8 rounded-full bg-charcoal hover:bg-charcoal/90 text-white shadow-2xl z-50 font-body font-semibold"
      >
        <Map className="w-5 h-5 mr-2" />
        Show Map
      </Button>

      {/* Quick View Modal */}
      <QuickViewModal
        property={selectedProperty}
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}
