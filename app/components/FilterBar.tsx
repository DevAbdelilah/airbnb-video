"use client";

import { useState } from "react";
import { AiOutlineFilter, AiOutlineDollar } from "react-icons/ai";
import { BsPeople } from "react-icons/bs";

interface FilterBarProps {
  onFiltersChange?: (filters: FilterOptions) => void;
}

interface FilterOptions {
  priceRange: [number, number];
  guests: number;
  propertyType: string;
  amenities: string[];
}

const FilterBar: React.FC<FilterBarProps> = ({ onFiltersChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    priceRange: [50, 500],
    guests: 1,
    propertyType: "any",
    amenities: [],
  });

  const propertyTypes = [
    { id: "any", name: "Any type" },
    { id: "house", name: "House" },
    { id: "apartment", name: "Apartment" },
    { id: "villa", name: "Villa" },
    { id: "cabin", name: "Cabin" },
  ];

  const amenitiesList = [
    { id: "wifi", name: "WiFi" },
    { id: "kitchen", name: "Kitchen" },
    { id: "parking", name: "Free parking" },
    { id: "pool", name: "Pool" },
    { id: "gym", name: "Gym" },
    { id: "spa", name: "Spa" },
  ];

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange?.(newFilters);
  };

  const handleAmenityToggle = (amenityId: string) => {
    const newAmenities = filters.amenities.includes(amenityId)
      ? filters.amenities.filter((id) => id !== amenityId)
      : [...filters.amenities, amenityId];
    handleFilterChange("amenities", newAmenities);
  };

  const clearFilters = () => {
    const defaultFilters = {
      priceRange: [50, 500] as [number, number],
      guests: 1,
      propertyType: "any",
      amenities: [],
    };
    setFilters(defaultFilters);
    onFiltersChange?.(defaultFilters);
  };

  return (
    <div className="relative">
      {/* Filter Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-full hover:border-gray-400 transition-colors"
      >
        <AiOutlineFilter size={16} />
        <span className="text-sm font-medium">Filters</span>
        {(filters.amenities.length > 0 || filters.propertyType !== "any") && (
          <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
        )}
      </button>

      {/* Filter Panel */}
      {isOpen && (
        <div className="absolute top-12 right-0 w-80 bg-white border border-gray-200 rounded-xl shadow-xl z-50 p-6">
          {/* Price Range */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              <AiOutlineDollar size={16} className="text-gray-600" />
              <h3 className="font-semibold">Price Range</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="text-xs text-gray-600">Min</label>
                  <input
                    type="number"
                    value={filters.priceRange[0]}
                    onChange={(e) =>
                      handleFilterChange("priceRange", [
                        parseInt(e.target.value),
                        filters.priceRange[1],
                      ])
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-600">Max</label>
                  <input
                    type="number"
                    value={filters.priceRange[1]}
                    onChange={(e) =>
                      handleFilterChange("priceRange", [
                        filters.priceRange[0],
                        parseInt(e.target.value),
                      ])
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                value={filters.priceRange[1]}
                onChange={(e) =>
                  handleFilterChange("priceRange", [
                    filters.priceRange[0],
                    parseInt(e.target.value),
                  ])
                }
                className="w-full accent-rose-500"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="mb-6">
            <div className="flex items-center space-x-2 mb-3">
              <BsPeople size={16} className="text-gray-600" />
              <h3 className="font-semibold">Guests</h3>
            </div>
            <select
              value={filters.guests}
              onChange={(e) =>
                handleFilterChange("guests", parseInt(e.target.value))
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                <option key={num} value={num}>
                  {num} guest{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Property Type</h3>
            <div className="grid grid-cols-2 gap-2">
              {propertyTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => handleFilterChange("propertyType", type.id)}
                  className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                    filters.propertyType === type.id
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {type.name}
                </button>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div className="mb-6">
            <h3 className="font-semibold mb-3">Amenities</h3>
            <div className="grid grid-cols-2 gap-2">
              {amenitiesList.map((amenity) => (
                <button
                  key={amenity.id}
                  onClick={() => handleAmenityToggle(amenity.id)}
                  className={`px-3 py-2 text-sm rounded-lg border transition-colors ${
                    filters.amenities.includes(amenity.id)
                      ? "bg-rose-500 text-white border-rose-500"
                      : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                  }`}
                >
                  {amenity.name}
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={clearFilters}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Clear all
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-rose-500 rounded-lg hover:bg-rose-600 transition-colors"
            >
              Apply filters
            </button>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-25 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default FilterBar;
