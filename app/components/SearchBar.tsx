"use client";

import { useState } from "react";
import { BiSearch } from "react-icons/bi";

interface SearchBarProps {
  onSearch?: (data: SearchData) => void;
}

interface SearchData {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [searchData, setSearchData] = useState<SearchData>({
    location: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  const [activeField, setActiveField] = useState<string | null>(null);

  const handleSearch = () => {
    onSearch?.(searchData);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex items-center bg-white border border-gray-300 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Location */}
        <div
          className={`flex-1 px-6 py-4 cursor-pointer transition-colors ${
            activeField === "location" ? "bg-gray-50" : "hover:bg-gray-50"
          }`}
          onClick={() => setActiveField("location")}
        >
          <div className="text-sm font-semibold text-gray-800">Where</div>
          <input
            type="text"
            placeholder="Search destinations"
            value={searchData.location}
            onChange={(e) =>
              setSearchData({ ...searchData, location: e.target.value })
            }
            className="w-full text-sm text-gray-600 bg-transparent outline-none placeholder-gray-400"
            onFocus={() => setActiveField("location")}
            onBlur={() => setActiveField(null)}
          />
        </div>

        {/* Check In */}
        <div
          className={`flex-1 px-6 py-4 border-l border-gray-300 cursor-pointer transition-colors ${
            activeField === "checkin" ? "bg-gray-50" : "hover:bg-gray-50"
          }`}
          onClick={() => setActiveField("checkin")}
        >
          <div className="text-sm font-semibold text-gray-800">Check in</div>
          <input
            type="date"
            value={searchData.checkIn}
            onChange={(e) =>
              setSearchData({ ...searchData, checkIn: e.target.value })
            }
            className="w-full text-sm text-gray-600 bg-transparent outline-none"
            onFocus={() => setActiveField("checkin")}
            onBlur={() => setActiveField(null)}
          />
        </div>

        {/* Check Out */}
        <div
          className={`flex-1 px-6 py-4 border-l border-gray-300 cursor-pointer transition-colors ${
            activeField === "checkout" ? "bg-gray-50" : "hover:bg-gray-50"
          }`}
          onClick={() => setActiveField("checkout")}
        >
          <div className="text-sm font-semibold text-gray-800">Check out</div>
          <input
            type="date"
            value={searchData.checkOut}
            onChange={(e) =>
              setSearchData({ ...searchData, checkOut: e.target.value })
            }
            className="w-full text-sm text-gray-600 bg-transparent outline-none"
            onFocus={() => setActiveField("checkout")}
            onBlur={() => setActiveField(null)}
          />
        </div>

        {/* Guests */}
        <div
          className={`flex-1 px-6 py-4 border-l border-gray-300 cursor-pointer transition-colors ${
            activeField === "guests" ? "bg-gray-50" : "hover:bg-gray-50"
          }`}
          onClick={() => setActiveField("guests")}
        >
          <div className="text-sm font-semibold text-gray-800">Who</div>
          <select
            value={searchData.guests}
            onChange={(e) =>
              setSearchData({ ...searchData, guests: parseInt(e.target.value) })
            }
            className="w-full text-sm text-gray-600 bg-transparent outline-none"
            onFocus={() => setActiveField("guests")}
            onBlur={() => setActiveField(null)}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} guest{num > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Search Button */}
        <button
          onClick={handleSearch}
          className="bg-rose-500 text-white p-4 rounded-full mr-2 hover:bg-rose-600 transition-colors duration-200 hover:scale-105 transform"
        >
          <BiSearch size={16} />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
