import { useState } from "react";
import SearchBar from "../components/explore/SearchBar";
import ResultsHeader from "../components/explore/ResultsHeader";
import PropertyGrid from "../components/explore/PropertyGrid";
import ShowMoreButton from "../components/explore/ShowMoreButton";
import { PROPERTIES_DATA, PROPERTY_COUNT } from "../data/propertiesData";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const ITEMS_PER_PAGE = 9;

const ExplorePage = () => {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sortValue, setSortValue] = useState("default");
  const [loading, setLoading] = useState(false);

  const getSortedProperties = () => {
    const data = [...PROPERTIES_DATA];
    if (sortValue === "price-asc") return data.sort((a, b) => a.price - b.price);
    if (sortValue === "price-desc") return data.sort((a, b) => b.price - a.price);
    if (sortValue === "for-sale") return data.filter((p) => p.listingType === "sale");
    if (sortValue === "for-rent") return data.filter((p) => p.listingType === 'rent');
    return data;
  };

  const visibleProperties = getSortedProperties().slice(0, visibleCount);
  const hasMore = visibleCount < PROPERTIES_DATA.length;

  const handleShowMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
      setLoading(false);
    }, 500);
  };

  const handleSearch = (filters) => {
    console.log("Search filters:", filters);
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
          count={PROPERTY_COUNT}
          sortValue={sortValue}
          onSortChange={setSortValue}
        />

        {/* Property Grid */}
        <PropertyGrid properties={visibleProperties} />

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