"use client";

import { useState } from "react";
import Container from "./components/Container";
import Heading from "./components/Heading";
import SearchBar from "./components/SearchBar";
import CategorySelector from "./components/CategorySelector";
import PropertyCard from "./components/PropertyCard";
import LoadingSpinner from "./components/LoadingSpinner";
import FilterBar from "./components/FilterBar";
import Toast from "./components/Toast";

// Sample property data
const sampleProperties = [
  {
    id: "1",
    title: "Luxury Beach Villa",
    location: "Malibu, California",
    price: 450,
    rating: 4.9,
    images: [],
  },
  {
    id: "2",
    title: "Mountain Cabin Retreat",
    location: "Aspen, Colorado",
    price: 280,
    rating: 4.8,
    images: [],
  },
  {
    id: "3",
    title: "Downtown Loft",
    location: "New York, NY",
    price: 320,
    rating: 4.7,
    images: [],
  },
  {
    id: "4",
    title: "Countryside Cottage",
    location: "Tuscany, Italy",
    price: 180,
    rating: 4.9,
    images: [],
  },
  {
    id: "5",
    title: "Desert Oasis",
    location: "Scottsdale, Arizona",
    price: 220,
    rating: 4.6,
    images: [],
  },
  {
    id: "6",
    title: "Lakeside Lodge",
    location: "Lake Tahoe, Nevada",
    price: 350,
    rating: 4.8,
    images: [],
  },
];

export default function Home() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState(sampleProperties);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  const showToast = (
    message: string,
    type: "success" | "error" | "info" = "info"
  ) => {
    setToast({ message, type });
  };

  const handleSearch = (searchData: any) => {
    setIsLoading(true);
    showToast("Searching for your perfect stay...", "info");
    // Simulate API call
    setTimeout(() => {
      console.log("Searching with:", searchData);
      setIsLoading(false);
      showToast("Found amazing places for you!", "success");
    }, 1500);
  };

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setIsLoading(true);
    showToast("Filtering properties...", "info");
    // Simulate filtering
    setTimeout(() => {
      setIsLoading(false);
      showToast("Properties filtered successfully!", "success");
    }, 800);
  };

  const handleFavoriteToggle = (propertyId: string) => {
    const isAdding = !favorites.includes(propertyId);
    setFavorites((prev) =>
      prev.includes(propertyId)
        ? prev.filter((id) => id !== propertyId)
        : [...prev, propertyId]
    );

    showToast(
      isAdding ? "Added to favorites!" : "Removed from favorites",
      "success"
    );
  };

  const handlePropertyClick = (propertyId: string) => {
    console.log("Viewing property:", propertyId);
    showToast("Loading property details...", "info");
    // Navigate to property detail page
  };

  const handleFiltersChange = (filters: any) => {
    console.log("Filters changed:", filters);
    showToast("Filters applied successfully!", "success");
  };

  return (
    <>
      <Container>
        <div className="pt-24 pb-20">
          {/* Hero Section */}
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="animate-fade-in">
              <Heading
                title="Welcome to Airbnb"
                subtitle="Find your perfect stay anywhere in the world"
                center
              />
            </div>

            {/* Enhanced Search Bar */}
            <div className="mt-8 w-full animate-slide-up">
              <SearchBar onSearch={handleSearch} />
            </div>

            {/* Quick Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8 text-center animate-fade-in-delay">
              <div className="hover-lift">
                <div className="text-2xl font-bold text-rose-500">1M+</div>
                <div className="text-sm text-gray-600">Properties</div>
              </div>
              <div className="hover-lift">
                <div className="text-2xl font-bold text-rose-500">190+</div>
                <div className="text-sm text-gray-600">Countries</div>
              </div>
              <div className="hover-lift">
                <div className="text-2xl font-bold text-rose-500">5M+</div>
                <div className="text-sm text-gray-600">Happy Guests</div>
              </div>
            </div>
          </div>

          {/* Categories Section */}
          <div className="mt-16">
            <Heading
              title="Explore by category"
              subtitle="Discover unique places to stay"
            />

            <div className="mt-8">
              <CategorySelector onCategorySelect={handleCategorySelect} />
            </div>
          </div>

          {/* Featured Properties Section */}
          <div className="mt-16">
            <div className="flex items-center justify-between mb-8">
              <Heading
                title="Featured stays"
                subtitle="Handpicked properties for your next adventure"
              />

              {/* Controls */}
              <div className="flex items-center space-x-4">
                <FilterBar onFiltersChange={handleFiltersChange} />

                {/* View toggle */}
                <div className="hidden md:flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                  <button className="px-3 py-1 bg-white rounded-md shadow-sm text-sm font-medium">
                    Grid
                  </button>
                  <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900">
                    List
                  </button>
                </div>
              </div>
            </div>

            {/* Results count */}
            <div className="mb-6">
              <p className="text-sm text-gray-600">
                {searchResults.length} properties found
                {selectedCategory && ` in ${selectedCategory}`}
              </p>
            </div>

            {/* Loading state */}
            {isLoading ? (
              <div className="flex justify-center py-20">
                <LoadingSpinner size="lg" text="Finding amazing places..." />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {searchResults.map((property) => (
                  <PropertyCard
                    key={property.id}
                    id={property.id}
                    title={property.title}
                    location={property.location}
                    price={property.price}
                    rating={property.rating}
                    images={property.images}
                    isFavorite={favorites.includes(property.id)}
                    onFavoriteToggle={handleFavoriteToggle}
                    onClick={handlePropertyClick}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="mt-20 bg-gradient-to-r from-rose-500 to-pink-500 rounded-2xl p-12 text-center text-white hover-lift">
            <h2 className="text-3xl font-bold mb-4">
              Ready to start your journey?
            </h2>
            <p className="text-lg mb-8 opacity-90">
              Join millions of travelers who trust Airbnb for their perfect stay
            </p>
            <button
              onClick={() => showToast("Let's get started!", "success")}
              className="bg-white text-rose-500 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200 transform hover:scale-105"
            >
              Start Exploring
            </button>
          </div>
        </div>
      </Container>

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}
