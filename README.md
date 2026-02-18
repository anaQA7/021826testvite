# Airbnb Property Listing Explorer

A modern, editorial-style property discovery interface built with React, TypeScript, and Tailwind CSS.

## Features

### 🎨 Design
- **Modern Editorial Aesthetic**: Warm cream backgrounds, sophisticated typography, and soft UI elements
- **Custom Typography**: 
  - Fraunces for display/headings
  - Manrope for body text
  - Space Grotesk for pricing/data
- **Warm Color Palette**: Cream (#FAF8F5), Coral (#FF5A5F), Charcoal (#2B2B2B)
- **Subtle Paper Grain Texture**: Adds tactile depth to the background

### 🏠 Property Browsing
- **Responsive Grid Layout**: 3 columns on desktop, 2 on tablet, 1 on mobile
- **Interactive Property Cards**:
  - Image carousel with swipe/click navigation
  - Hover effects with smooth elevation and zoom
  - Wishlist functionality with heart icon animation
  - Star ratings and pricing
- **Infinite Scroll**: Smooth loading of additional properties
- **Quick View Modal**: Expanded property details without leaving browse context

### 🔍 Advanced Filtering
- **Date Range Picker**: Select check-in/check-out dates
- **Guest Counter**: Filter by number of guests
- **Price Range Slider**: Filter by nightly rate ($0-$2000)
- **Property Type**: Filter by house, apartment, villa, cabin, etc.
- **Active Filter Indicators**: Visual feedback on applied filters
- **Clear All**: Quick reset of all filters

### ✨ Interactions
- **Staggered Card Animation**: Cards fade in with 50ms delay between each
- **Smooth Transitions**: 200-300ms ease-out transitions throughout
- **Backdrop Blur**: Filter bar blurs when scrolled
- **Wishlist Persistence**: Saved to localStorage across sessions
- **Skeleton Loading**: Smooth loading states

## Project Structure

```
src/
├── components/
│   ├── FilterBar.tsx          # Filter controls with popovers
│   ├── PropertyCard.tsx       # Individual property card
│   ├── PropertyExplorer.tsx   # Main container component
│   ├── QuickViewModal.tsx     # Property detail modal
│   └── ui/                    # ShadCN UI components
├── data/
│   └── mockProperties.ts      # Sample property data
├── hooks/
│   └── useWishlist.ts         # Wishlist management hook
└── types/
    └── property.ts            # TypeScript interfaces

```

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **ShadCN UI** component library
- **Radix UI** primitives
- **Lucide React** icons
- **date-fns** for date handling
- **Framer Motion** for animations (ready to use)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Key Components

### PropertyExplorer
Main container managing state for filters, wishlist, and property display.

### FilterBar
Floating filter bar with calendar picker, guest counter, price slider, and property type selector.

### PropertyCard
Individual property card with image carousel, wishlist toggle, and hover effects.

### QuickViewModal
Full property details with image gallery, amenities, host info, and booking CTA.

## Customization

### Adding Properties
Edit `src/data/mockProperties.ts` to add more properties.

### Styling
- Colors: Update `tailwind.config.js`
- Typography: Modify font families in Tailwind config
- Spacing: Adjust in component files

## Performance

- Lazy image loading with Unsplash optimization
- Debounced filter application
- Optimistic UI updates
- Virtualized scrolling ready (currently paginated)

## Browser Support

Modern browsers with ES6+ support:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

---

Built with ❤️ following modern design patterns and best practices.
