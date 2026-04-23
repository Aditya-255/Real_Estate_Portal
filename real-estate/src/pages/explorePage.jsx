import { useState, useEffect } from "react";
import SearchBar from "../components/explore/SearchBar";
import ResultsHeader from "../components/explore/ResultsHeader";
import PropertyGrid from "../components/explore/PropertyGrid";
import ShowMoreButton from "../components/explore/ShowMoreButton";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const ITEMS_PER_PAGE = 9;

const ExplorePage = () => {
  const [properties, setProperties] = useState([]);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sortValue, setSortValue] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProperties = async (filters = {}) => {
    setLoading(true);
    setError(null);
    try {
      let url = "http://localhost:5000/api/property";
      const params = new URLSearchParams();
      
      if (filters.location) params.append("location", filters.location);
      if (filters.propertyType) params.append("propertyType", filters.propertyType);
      if (filters.bedrooms) params.append("bedrooms", filters.bedrooms);
      
      if (filters.price) {
        if (filters.price.includes("-")) {
          const [min, max] = filters.price.split("-");
          params.append("minPrice", min);
          params.append("maxPrice", max);
        } else if (filters.price.endsWith("+")) {
          params.append("minPrice", filters.price.replace("+", ""));
        }
      }

      const queryString = params.toString();
      if (queryString) url += `?${queryString}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch properties");
      
      const data = await response.json();
      
      const mappedProperties = (data.properties || []).map((p) => ({
        id: p.property_id,
        title: p.title,
        price: Number(p.price),
        location: `${p.locality}, ${p.city}`,
        image: Array.isArray(p.images) && p.images.length > 0 
          ? p.images[0] 
          : "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80",
        listingType: (p.purpose || "").toLowerCase().includes("rent") ? "rent" : "sale",
      }));

      setProperties(mappedProperties);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setError("Could not load properties. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const getSortedProperties = () => {
    const data = [...properties];
    if (sortValue === "price-asc") return data.sort((a, b) => a.price - b.price);
    if (sortValue === "price-desc") return data.sort((a, b) => b.price - a.price);
    if (sortValue === "for-sale") return data.filter((p) => p.listingType === "sale");
    if (sortValue === "for-rent") return data.filter((p) => p.listingType === 'rent');
    return data;
  };

  const visibleProperties = getSortedProperties().slice(0, visibleCount);
  const hasMore = visibleCount < properties.length;

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
  };

  const handleSearch = (filters) => {
    setVisibleCount(ITEMS_PER_PAGE);
    fetchProperties(filters);
  };

  return (
    <div className="min-h-screen font-[Poppins]" style={{ backgroundColor: "#F5F7FA" }}>
      <Navbar/>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 font-[Poppins]">
            Search Properties
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-[Poppins]">
            Find your perfect home from our listings
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Results Header */}
        <ResultsHeader
          count={properties.length}
          sortValue={sortValue}
          onSortChange={setSortValue}
        />

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1DD1A1]"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-500 font-medium">{error}</p>
            <button 
              onClick={() => fetchProperties()}
              className="mt-4 text-[#1DD1A1] hover:underline font-semibold"
            >
              Try Again
            </button>
          </div>
        ) : (
          <PropertyGrid properties={visibleProperties} />
        )}

        {/* Show More */}
        {hasMore && (
          <ShowMoreButton onClick={handleShowMore} loading={loading} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ExplorePage;