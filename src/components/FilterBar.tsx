import { useState } from "react";
import { Calendar, Users, DollarSign, Home } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FilterState } from "@/types/property";
import { format } from "date-fns";

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  isScrolled: boolean;
}

const propertyTypes = ["House", "Apartment", "Villa", "Cabin", "Loft", "Cottage", "Treehouse", "Townhouse"];

export function FilterBar({ filters, onFilterChange, isScrolled }: FilterBarProps) {
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [tempGuests, setTempGuests] = useState(filters.guests);
  const [tempPriceRange, setTempPriceRange] = useState(filters.priceRange);

  const handleDateSelect = (range: { from: Date | undefined; to: Date | undefined } | undefined) => {
    if (range) {
      onFilterChange({ ...filters, dates: range });
    }
  };

  const handleGuestsApply = () => {
    onFilterChange({ ...filters, guests: tempGuests });
    setActiveFilter(null);
  };

  const handlePriceApply = () => {
    onFilterChange({ ...filters, priceRange: tempPriceRange });
    setActiveFilter(null);
  };

  const handlePropertyTypeToggle = (type: string) => {
    const newTypes = filters.propertyTypes.includes(type)
      ? filters.propertyTypes.filter((t) => t !== type)
      : [...filters.propertyTypes, type];
    onFilterChange({ ...filters, propertyTypes: newTypes });
  };

  const hasActiveFilters = 
    filters.dates.from || 
    filters.guests > 1 || 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < 2000 ||
    filters.propertyTypes.length > 0;

  return (
    <div
      className={cn(
        "sticky top-0 z-40 transition-all duration-300",
        isScrolled && "backdrop-blur-md bg-cream/95 shadow-md"
      )}
    >
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Dates Filter */}
          <Popover open={activeFilter === "dates"} onOpenChange={(open) => setActiveFilter(open ? "dates" : null)}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-12 px-5 rounded-full border-2 border-softBeige bg-white hover:bg-white hover:shadow-lg transition-all duration-200",
                  activeFilter === "dates" && "border-charcoal shadow-lg scale-105",
                  filters.dates.from && "border-coral"
                )}
              >
                <Calendar className="w-4 h-4 mr-2" />
                <span className="font-body font-medium">
                  {filters.dates.from
                    ? filters.dates.to
                      ? `${format(filters.dates.from, "MMM d")} - ${format(filters.dates.to, "MMM d")}`
                      : format(filters.dates.from, "MMM d")
                    : "Dates"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 rounded-2xl" align="start">
              <CalendarComponent
                mode="range"
                selected={{ from: filters.dates.from, to: filters.dates.to }}
                onSelect={handleDateSelect}
                numberOfMonths={2}
              />
            </PopoverContent>
          </Popover>

          {/* Guests Filter */}
          <Popover open={activeFilter === "guests"} onOpenChange={(open) => setActiveFilter(open ? "guests" : null)}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-12 px-5 rounded-full border-2 border-softBeige bg-white hover:bg-white hover:shadow-lg transition-all duration-200",
                  activeFilter === "guests" && "border-charcoal shadow-lg scale-105",
                  filters.guests > 1 && "border-coral"
                )}
              >
                <Users className="w-4 h-4 mr-2" />
                <span className="font-body font-medium">
                  {filters.guests} {filters.guests === 1 ? "Guest" : "Guests"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6 rounded-2xl" align="start">
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-lg">Number of Guests</h4>
                <div className="flex items-center justify-between">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full"
                    onClick={() => setTempGuests(Math.max(1, tempGuests - 1))}
                  >
                    -
                  </Button>
                  <span className="font-data text-xl font-semibold">{tempGuests}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full"
                    onClick={() => setTempGuests(Math.min(16, tempGuests + 1))}
                  >
                    +
                  </Button>
                </div>
                <Button
                  onClick={handleGuestsApply}
                  className="w-full bg-coral hover:bg-coral/90 text-white rounded-full h-11 font-body font-semibold"
                >
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Price Range Filter */}
          <Popover open={activeFilter === "price"} onOpenChange={(open) => setActiveFilter(open ? "price" : null)}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-12 px-5 rounded-full border-2 border-softBeige bg-white hover:bg-white hover:shadow-lg transition-all duration-200",
                  activeFilter === "price" && "border-charcoal shadow-lg scale-105",
                  (filters.priceRange[0] > 0 || filters.priceRange[1] < 2000) && "border-coral"
                )}
              >
                <DollarSign className="w-4 h-4 mr-2" />
                <span className="font-body font-medium">
                  ${filters.priceRange[0]} - ${filters.priceRange[1]}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6 rounded-2xl" align="start">
              <div className="space-y-6">
                <h4 className="font-display font-semibold text-lg">Price Range</h4>
                <div className="space-y-4">
                  <Slider
                    value={tempPriceRange}
                    onValueChange={(value) => setTempPriceRange(value as [number, number])}
                    max={2000}
                    min={0}
                    step={50}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-mediumGray">
                    <span>${tempPriceRange[0]}</span>
                    <span>${tempPriceRange[1]}</span>
                  </div>
                </div>
                <Button
                  onClick={handlePriceApply}
                  className="w-full bg-coral hover:bg-coral/90 text-white rounded-full h-11 font-body font-semibold"
                >
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          {/* Property Type Filter */}
          <Popover open={activeFilter === "type"} onOpenChange={(open) => setActiveFilter(open ? "type" : null)}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "h-12 px-5 rounded-full border-2 border-softBeige bg-white hover:bg-white hover:shadow-lg transition-all duration-200",
                  activeFilter === "type" && "border-charcoal shadow-lg scale-105",
                  filters.propertyTypes.length > 0 && "border-coral"
                )}
              >
                <Home className="w-4 h-4 mr-2" />
                <span className="font-body font-medium">
                  {filters.propertyTypes.length > 0
                    ? `${filters.propertyTypes.length} Type${filters.propertyTypes.length > 1 ? "s" : ""}`
                    : "Property Type"}
                </span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-6 rounded-2xl" align="start">
              <div className="space-y-4">
                <h4 className="font-display font-semibold text-lg">Property Type</h4>
                <div className="grid grid-cols-2 gap-2">
                  {propertyTypes.map((type) => (
                    <Button
                      key={type}
                      variant={filters.propertyTypes.includes(type) ? "default" : "outline"}
                      className={cn(
                        "rounded-full font-body font-medium",
                        filters.propertyTypes.includes(type) && "bg-coral hover:bg-coral/90 text-white"
                      )}
                      onClick={() => handlePropertyTypeToggle(type)}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <Button
              variant="ghost"
              className="h-12 px-5 rounded-full font-body font-medium hover:bg-softBeige"
              onClick={() =>
                onFilterChange({
                  dates: { from: undefined, to: undefined },
                  guests: 1,
                  priceRange: [0, 2000],
                  propertyTypes: [],
                })
              }
            >
              Clear All
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
