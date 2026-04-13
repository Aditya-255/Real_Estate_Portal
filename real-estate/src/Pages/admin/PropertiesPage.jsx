import { useEffect, useMemo, useState } from "react";
import { Building2 } from "lucide-react";
import PropertyFilters from "../../components/admin/properties/PropertyFilters";
import PropertyTable from "../../components/admin/properties/PropertyTable";
import PropertyPagination from "../../components/admin/properties/PropertyPagination";
import PropertyViewModal from "../../components/admin/properties/PropertyViewModal";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";

const ITEMS_PER_PAGE = 100;

const formatListedOn = (rawDate) => {
  if (!rawDate) return "-";
  return new Date(rawDate).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatPurpose = (purposeValue) => {
  const raw = (purposeValue || "").toString().trim().toLowerCase();
  if (raw.includes("rent")) return "RENT";
  return "SALE";
};

const formatPrice = (price) => {
  if (price === null || price === undefined || price === "") return "-";
  return Number(price).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
};

const mapStatus = (property) => {
  if (property.is_hidden) return "Hidden";
  const availability = (property.availability || "").toString().trim().toLowerCase();
  if (availability === "sold") return "Sold";
  return "Active";
};

const mapApiPropertyToTable = (property) => ({
  id: property.property_id,
  title: property.title || "Untitled Property",
  subtitle: `${property.property_type || "Property"} · ${property.bedrooms || 0} BHK · ${property.area_size || 0} sq ft`,
  owner: property.owner_name || "Unknown",
  purpose: formatPurpose(property.purpose),
  location: [property.city, property.locality].filter(Boolean).join(", ") || "-",
  price: formatPrice(property.price),
  listedOn: formatListedOn(property.created_at),
  status: mapStatus(property),
});

const PropertiesPage = () => {
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewProperty, setViewProperty] = useState(null);
  const [loadingProperties, setLoadingProperties] = useState(true);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    const fetchProperties = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setFetchError("Please login as admin to view properties.");
        setLoadingProperties(false);
        return;
      }

      try {
        setFetchError("");
        const response = await fetch("http://localhost:5000/api/property/admin/all", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setFetchError(data?.message || data?.error || "Failed to fetch properties.");
          setProperties([]);
          return;
        }

        const mappedProperties = Array.isArray(data.properties)
          ? data.properties.map(mapApiPropertyToTable)
          : [];

        setProperties(mappedProperties);
      } catch (error) {
        setFetchError("Network error while loading properties.");
        setProperties([]);
      } finally {
        setLoadingProperties(false);
      }
    };

    fetchProperties();
  }, []);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location.toLowerCase().includes(search.toLowerCase()) ||
        p.owner.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "All" || p.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [properties, search, filter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleSearch = (val) => { setSearch(val); setCurrentPage(1); };
  const handleFilter = (val) => { setFilter(val); setCurrentPage(1); };

  const handleToggleHide = async (id) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login as admin.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/property/admin/${id}/visibility`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (!response.ok) {
        alert(data?.message || data?.error || "Failed to update visibility.");
        return;
      }

      const isHidden = Boolean(data?.property?.is_hidden);
      setProperties((prev) =>
        prev.map((p) =>
          p.id === id ? { ...p, status: isHidden ? "Hidden" : "Active" } : p
        )
      );
    } catch (error) {
      alert("Network error while updating visibility.");
    }
  };

  const handleDelete = async (id) => {
    const shouldDelete = window.confirm("Are you sure you want to delete this property?");
    if (!shouldDelete) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login as admin.");
      return;
    }

    try {
      const response = await fetch(`http://localhost:5000/api/property/admin/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data?.message || data?.error || "Failed to delete property.");
        return;
      }

      setProperties((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      alert("Network error while deleting property.");
    }
  };

  const handleRestore = (id) => handleToggleHide(id);

  const pageTitles = {
    "/property-page": "Properties",
  };

  const [activePage] = useState("/property-page");

  return (
    <div className="flex bg-gray-50 min-h-screen" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Sidebar */}
      <Sidebar activePage={activePage} />
      
      <div className="flex-1 ml-60 flex flex-col min-h-screen">

        {/* Page Header */}
        <TopBar title={pageTitles[activePage]}/>

        <div className="px-8 py-7">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-gray-800">All Properties</h2>
            <div className="flex items-center gap-2 bg-[#1DD1A11A] border border-[#1DD1A1]/20 text-[#1DD1A1] text-xs font-semibold px-3 py-1.5 rounded-lg">
              <Building2 size={14} />
              {filtered.length} Properties
            </div>
          </div>

          {/* Filters */}
          <PropertyFilters
            search={search}
            onSearch={handleSearch}
            filter={filter}
            onFilter={handleFilter}
          />

          {loadingProperties && (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
              <p className="text-sm text-gray-400">Loading properties...</p>
            </div>
          )}

          {!loadingProperties && fetchError && (
            <div className="bg-white rounded-2xl border border-red-100 py-16 text-center">
              <p className="text-sm text-red-500">{fetchError}</p>
            </div>
          )}

          {/* Table */}
          {!loadingProperties && !fetchError && (
            <PropertyTable
              properties={paginated}
              onView={setViewProperty}
              onToggleHide={handleToggleHide}
              onDelete={handleDelete}
              onRestore={handleRestore}
            />
          )}

          {/* Pagination */}
          {!loadingProperties && !fetchError && filtered.length > 0 && (
            <PropertyPagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filtered.length}
              itemsPerPage={ITEMS_PER_PAGE}
              onPageChange={setCurrentPage}
            />
          )}

          {!loadingProperties && !fetchError && filtered.length === 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 py-16 text-center">
              <Building2 size={36} className="text-gray-200 mx-auto mb-3" />
              <p className="text-sm text-gray-400">No properties found.</p>
            </div>
          )}
        </div>

      {/* View Modal */}
      <PropertyViewModal property={viewProperty} onClose={() => setViewProperty(null)} />
      </div>
    </div>
  );
};

export default PropertiesPage;