"use client";

import { useState } from "react";

interface Category {
  id: string;
  name: string;
  icon: string;
  description?: string;
}

interface CategorySelectorProps {
  onCategorySelect?: (categoryId: string) => void;
}

const categories: Category[] = [
  {
    id: "beach",
    name: "Beach",
    icon: "🏖️",
    description: "Beachfront properties",
  },
  {
    id: "mountains",
    name: "Mountains",
    icon: "⛰️",
    description: "Mountain retreats",
  },
  { id: "city", name: "City", icon: "🏙️", description: "Urban experiences" },
  {
    id: "countryside",
    name: "Countryside",
    icon: "🌾",
    description: "Rural getaways",
  },
  {
    id: "desert",
    name: "Desert",
    icon: "🏜️",
    description: "Desert adventures",
  },
  { id: "lake", name: "Lake", icon: "🏞️", description: "Lakeside stays" },
  { id: "forest", name: "Forest", icon: "🌲", description: "Forest cabins" },
  { id: "island", name: "Island", icon: "🏝️", description: "Island escapes" },
];

const CategorySelector: React.FC<CategorySelectorProps> = ({
  onCategorySelect,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId === selectedCategory ? null : categoryId);
    onCategorySelect?.(categoryId);
  };

  return (
    <div className="w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`relative flex flex-col items-center p-4 rounded-xl cursor-pointer transition-all duration-300 transform hover:scale-105 ${
              selectedCategory === category.id
                ? "bg-rose-50 border-2 border-rose-500 shadow-lg"
                : hoveredCategory === category.id
                ? "bg-gray-50 border-2 border-gray-300 shadow-md"
                : "bg-white border-2 border-gray-200 hover:border-gray-400 hover:shadow-md"
            }`}
            onClick={() => handleCategoryClick(category.id)}
            onMouseEnter={() => setHoveredCategory(category.id)}
            onMouseLeave={() => setHoveredCategory(null)}
          >
            {/* Selection indicator */}
            {selectedCategory === category.id && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center">
                <svg
                  className="w-3 h-3 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            )}

            {/* Icon with animation */}
            <div
              className={`text-3xl mb-2 transition-transform duration-300 ${
                hoveredCategory === category.id ? "scale-125" : "scale-100"
              }`}
            >
              {category.icon}
            </div>

            {/* Category name */}
            <div
              className={`text-sm font-medium text-center transition-colors duration-200 ${
                selectedCategory === category.id
                  ? "text-rose-600"
                  : "text-gray-700"
              }`}
            >
              {category.name}
            </div>

            {/* Tooltip on hover */}
            {hoveredCategory === category.id && category.description && (
              <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10">
                {category.description}
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45"></div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Selected category info */}
      {selectedCategory && (
        <div className="mt-6 p-4 bg-rose-50 rounded-lg border border-rose-200">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">
              {categories.find((c) => c.id === selectedCategory)?.icon}
            </span>
            <div>
              <h3 className="font-semibold text-rose-800">
                {categories.find((c) => c.id === selectedCategory)?.name}{" "}
                Properties
              </h3>
              <p className="text-sm text-rose-600">
                Showing properties in the{" "}
                {categories
                  .find((c) => c.id === selectedCategory)
                  ?.name.toLowerCase()}{" "}
                category
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategorySelector;
