import { useState, useEffect } from "react";

export function useWishlist() {
  const [wishlisted, setWishlisted] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem("propertyWishlist");
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("propertyWishlist", JSON.stringify(Array.from(wishlisted)));
    } catch (error) {
      console.error("Failed to save wishlist:", error);
    }
  }, [wishlisted]);

  const toggleWishlist = (propertyId: string) => {
    setWishlisted((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(propertyId)) {
        newSet.delete(propertyId);
      } else {
        newSet.add(propertyId);
      }
      return newSet;
    });
  };

  return { wishlisted, toggleWishlist };
}
