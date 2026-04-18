import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "../components/explore/SearchBar";
import ResultsHeader from "../components/explore/ResultsHeader";
import PropertyGrid from "../components/explore/PropertyGrid";
import ShowMoreButton from "../components/explore/ShowMoreButton";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const ITEMS_PER_PAGE = 9;

const ExplorePage = () => {
  const [propertiesData, setPropertiesData] = useState([]);
  const [favoritesMap, setFavoritesMap] = useState(new Set());
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [sortValue, setSortValue] = useState("default");
  const [loading, setLoading] = useState(true);
  
  // Search Filters state
  const [searchFilters, setSearchFilters] = useState({
    location: "",
    propertyType: "",
    bedrooms: "",
    price: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const propsRes = await axios.get("http://localhost:5000/api/property");
        if (propsRes.data && propsRes.data.properties) {
          const formatted = propsRes.data.properties.map(p => {
            let safeImg = "https://via.placeholder.com/400x300?text=No+Image";
            if (Array.isArray(p.images) && p.images.length > 0) {
              safeImg = p.images[0];
            } else if (typeof p.images === "string") {
              if (p.images.startsWith("{")) {
                safeImg = p.images.replace(/^{|}$/g, '').split(',')[0].replace(/^"|"$/g, '');
              } else if (p.images.startsWith("[")) {
                try { safeImg = JSON.parse(p.images)[0]; } catch(e){ safeImg = p.images; }
              } else {
                safeImg = p.images;
              }
            }

            return {
              id: p.property_id,
              title: p.title,
              price: Number(p.price) || 0,
              location: p.locality || p.city,
              image: safeImg,
              listingType: (p.purpose && p.purpose.toLowerCase().includes("rent")) ? "rent" : "sale",
              propertyType: p.property_type || "",
              bedrooms: p.bedrooms || "",
            };
          });
          setPropertiesData(formatted);
        }
        
        // Fetch favorites
        const token = localStorage.getItem("token");
        let myFavIds = new Set();
        if (token) {
          try {
            const favRes = await axios.get("http://localhost:5000/api/favorites/my", {
              headers: { Authorization: `Bearer ${token}` }
            });
            if (favRes.data && favRes.data.favorites) {
              favRes.data.favorites.forEach(f => myFavIds.add(Number(f.property_id)));
            }
          } catch (e) {
            console.error("Explore fetch favorites error:", e);
          }
        }
        setFavoritesMap(myFavIds);

      } catch (err) {
        console.error("Explore fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);


  const getSortedProperties = () => {
    let data = [...propertiesData];

    // --- Search Filters ---
    if (searchFilters.location) {
      const q = searchFilters.location.toLowerCase();
      data = data.filter(p => (p.location && p.location.toLowerCase().includes(q)) || (p.title && p.title.toLowerCase().includes(q)));
    }
    if (searchFilters.propertyType) {
      data = data.filter(p => p.propertyType && p.propertyType.toLowerCase() === searchFilters.propertyType.toLowerCase());
    }
    if (searchFilters.bedrooms) {
      if (searchFilters.bedrooms === "5") {
        data = data.filter(p => Number(p.bedrooms) >= 5);
      } else {
        data = data.filter(p => String(p.bedrooms) === searchFilters.bedrooms);
      }
    }
    if (searchFilters.price) {
      if (searchFilters.price === "6000000+") {
        data = data.filter(p => p.price >= 6000000);
      } else {
        const [min, max] = searchFilters.price.split("-").map(Number);
        data = data.filter(p => p.price >= min && p.price <= max);
      }
    }

    // --- Sorting & Category Headers ---
    if (sortValue === "price-asc") return data.sort((a, b) => a.price - b.price);
    if (sortValue === "price-desc") return data.sort((a, b) => b.price - a.price);
    if (sortValue === "for-sale") return data.filter((p) => p.listingType === "sale");
    if (sortValue === "for-rent") return data.filter((p) => p.listingType === 'rent');
    
    return data;
  };

  const filteredAndSorted = getSortedProperties();
  const visibleProperties = filteredAndSorted.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSorted.length;

  const handleShowMore = () => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
      setLoading(false);
    }, 500);
  };

  const handleSearch = (filters) => {
    setSearchFilters(filters);
    setVisibleCount(ITEMS_PER_PAGE); // reset pagination when searching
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
          count={filteredAndSorted.length}
          sortValue={sortValue}
          onSortChange={setSortValue}
        />

        {/* Property Grid */}
        <PropertyGrid properties={visibleProperties} favoritesMap={favoritesMap} />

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